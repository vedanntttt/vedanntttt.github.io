// Publish ./out to the gh-pages branch, which GitHub Pages serves at https://vedanntttt.github.io
// Run with `npm run deploy` (it builds first). Uses the GitHub CLI sign-in to push.
import { execSync } from "node:child_process";
import { existsSync, rmSync } from "node:fs";

const run = (cmd, cwd = "out") => execSync(cmd, { cwd, stdio: "inherit" });
if (!existsSync("out/index.html")) throw new Error("No build in ./out. Run `npm run build` first.");
const rev = execSync("git rev-parse --short HEAD").toString().trim();
rmSync("out/.git", { recursive: true, force: true });
run("git init -q -b gh-pages");
run('git config user.name "Vedant Yadav"');
run("git config user.email 182497308+vedanntttt@users.noreply.github.com");
run("git add -A");
run(`git commit -q -m "Build of ${rev}"`);
run('git -c credential.helper= -c "credential.helper=!gh auth git-credential" push -f https://github.com/vedanntttt/vedanntttt.github.io.git gh-pages');
rmSync("out/.git", { recursive: true, force: true });
console.log("Pushed. GitHub Pages usually updates within a minute or two.");
