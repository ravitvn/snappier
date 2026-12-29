import { notarize } from "@electron/notarize";

export default async function notarizing(context) {
  const { electronPlatformName, appOutDir } = context;
  if (electronPlatformName !== "darwin") return;

  const appName = context.packager.appInfo.productFilename;
  const appPath = `${appOutDir}/${appName}.app`;

  const appleId      = process.env.APPLE_ID;
  const appleIdPass  = process.env.APPLE_ID_PASSWORD;
  const teamId       = process.env.APPLE_TEAM_ID;

  if (!appleId || !appleIdPass || !teamId) {
    console.warn(
      "\n⚠️  Skipping notarization — set APPLE_ID, APPLE_ID_PASSWORD, APPLE_TEAM_ID env vars\n"
    );
    return;
  }

  console.log(`\n🔏 Notarizing ${appName}…`);
  await notarize({ tool: "notarytool", appPath, appleId, appleIdPassword: appleIdPass, teamId });
  console.log(`✅ Notarization complete`);
}
