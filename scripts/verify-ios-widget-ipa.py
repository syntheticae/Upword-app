"""Verify the Upword host and WidgetKit extension inside an exported IPA on macOS."""

import os
import plistlib
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

HOST_ID = "com.syntheticae.upword"
WIDGET_ID = f"{HOST_ID}.widgets"
APP_GROUP = f"group.{HOST_ID}"


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def read_plist(path):
    with path.open("rb") as file:
        return plistlib.load(file)


def check_signature(bundle, bundle_id, team):
    subprocess.run(["codesign", "--verify", "--strict", str(bundle)], check=True)
    signature = plistlib.loads(subprocess.check_output(
        ["codesign", "--display", "--entitlements", "-", "--xml", str(bundle)]
    ))
    profile = plistlib.loads(subprocess.check_output(
        ["security", "cms", "-D", "-i", str(bundle / "embedded.mobileprovision")]
    ))
    require(team in profile["TeamIdentifier"], f"Profile team mismatch for {bundle_id}")
    require(signature.get("com.apple.developer.team-identifier") == team, f"Signature team mismatch for {bundle_id}")
    for entitlements in (signature, profile["Entitlements"]):
        require(
            entitlements.get("application-identifier") == f"{team}.{bundle_id}",
            f"Signing identifier mismatch for {bundle_id}",
        )
        require(APP_GROUP in entitlements.get("com.apple.security.application-groups", []),
                f"App Group missing for {bundle_id}")
        if bundle_id == HOST_ID:
            require("Default" in entitlements.get("com.apple.developer.applesignin", []),
                    "Sign in with Apple entitlement missing from host")


def verify(ipa, team):
    with TemporaryDirectory(prefix="upword-ipa-") as directory:
        subprocess.run(["ditto", "-x", "-k", str(ipa), directory], check=True)
        hosts = list((Path(directory) / "Payload").glob("*.app"))
        require(len(hosts) == 1, "Expected one host app in Payload")
        host = hosts[0]
        widget = host / "PlugIns" / "UpwordWidgets.appex"
        require(widget.is_dir(), "UpwordWidgets.appex is missing from the host")
        host_info = read_plist(host / "Info.plist")
        widget_info = read_plist(widget / "Info.plist")
        require(host_info["CFBundleIdentifier"] == HOST_ID, "Unexpected host bundle identifier")
        require(widget_info["CFBundleIdentifier"] == WIDGET_ID, "Unexpected widget bundle identifier")
        require(
            widget_info["NSExtension"]["NSExtensionPointIdentifier"] == "com.apple.widgetkit-extension",
            "Expected a WidgetKit extension",
        )
        for key in ("CFBundleVersion", "CFBundleShortVersionString"):
            require(widget_info[key] == host_info[key], f"Widget {key} differs from host")
        check_signature(host, HOST_ID, team)
        check_signature(widget, WIDGET_ID, team)
        print(f"Verified embedded UpwordWidgets.appex in build {host_info['CFBundleVersion']}.")


if __name__ == "__main__":
    require(len(sys.argv) == 2, "Expected one path to an exported Upword IPA")
    verify(Path(sys.argv[1]), os.environ["APPLE_TEAM_ID"])
