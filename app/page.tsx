import Image from "next/image";

export default function Home() {
  return (
    <div>
      starting of tailwind css battle project.
      open sourced.


      feat      → new feature
      fix       → bug fix
      style     → UI/design changes, no logic change
      refactor  → code restructure, no feature change
      chore     → setup, config, dependencies
      docs      → README, comments, documentation
      test      → adding tests
      perf      → performance improvement




      feat(editor): add live tailwind preview in sandboxed iframe
      feat(scoring): implement pixelmatch accuracy comparison
      feat(auth): add github oauth via supabase
      fix(editor): prevent iframe reload on every keystroke
      style(leaderboard): add gold color for rank 1 row
      chore: add supabase env vars to gitignore
      docs: update readme with local setup instructions
      refactor(scoring): move char count logic to utils helper
      perf(editor): debounce preview update by 300ms
      feat(challenges): add daily unlock cron job via vercel
    </div>
  );
}
