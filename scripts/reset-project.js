#!/usr/bin/env node

/**
 * Updated for src/app structure
 */

const fs = require("fs");
const path = require("path");
const readline = require("readline");

const root = process.cwd();
const SRC_DIR = path.join(root, "src");

const oldDirs = ["app", "components", "hooks", "constants", "scripts"];
const exampleDir = "app-example";
const newAppDir = "app";

const exampleDirPath = path.join(SRC_DIR, exampleDir);

const indexContent = `import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
    </View>
  );
}
`;

const layoutContent = `import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack />;
}
`;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function moveDirectories(userInput) {
  try {
    // Create app-example
    if (userInput === "y") {
      await fs.promises.mkdir(exampleDirPath, { recursive: true });
      console.log(`📁 src/${exampleDir} created`);
    }

    // Move or delete old dirs inside /src
    for (const dir of oldDirs) {
      const oldDirPath = path.join(SRC_DIR, dir);

      if (fs.existsSync(oldDirPath)) {
        if (userInput === "y") {
          const newDirPath = path.join(exampleDirPath, dir);
          await fs.promises.rename(oldDirPath, newDirPath);
          console.log(`➡️ src/${dir} moved to src/${exampleDir}/${dir}`);
        } else {
          await fs.promises.rm(oldDirPath, { recursive: true, force: true });
          console.log(`❌ src/${dir} deleted`);
        }
      } else {
        console.log(`⚠️ src/${dir} not found, skipping`);
      }
    }

    // Create fresh src/app
    const newAppDirPath = path.join(SRC_DIR, newAppDir);
    await fs.promises.mkdir(newAppDirPath, { recursive: true });

    console.log("\n📁 New src/app directory created");

    // Write index.tsx
    await fs.promises.writeFile(
      path.join(newAppDirPath, "index.tsx"),
      indexContent
    );
    console.log("📄 src/app/index.tsx created");

    // Write _layout.tsx
    await fs.promises.writeFile(
      path.join(newAppDirPath, "_layout.tsx"),
      layoutContent
    );
    console.log("📄 src/app/_layout.tsx created");

    console.log("\n✅ Reset complete!");
  } catch (err) {
    console.error(`❌ Error: ${err.message}`);
  }
}

rl.question("Move existing folders to src/app-example? (Y/n): ", (answer) => {
  const userInput = answer.trim().toLowerCase() || "y";

  if (userInput === "y" || userInput === "n") {
    moveDirectories(userInput).finally(() => rl.close());
  } else {
    console.log("❌ Invalid input. Enter Y or N.");
    rl.close();
  }
});
