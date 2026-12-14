# Create your first learning game

This walkthrough reuses a real game already in the repository instead of inventing an engine or parallel content format.

## 1. Run KidsPlay
Use Node.js 22, npm ci, npm run dev. Open the browser URL printed by Vite.

## 2. Inspect a working activity
Open content/knowledge/animal-homes.json: the association set knowledge.animals.homes.001 includes dog-kennel and rabbit-burrow rows and references canonical concept IDs in content/learnables/animals.json.

Open content/recipes/animal-home-story-activities.json. The existing activity uses drag_to_target@1:
```json
{
  "id": "animals.homes.match.story-pair.generated.001",
  "sourceRef": "knowledge.animals.homes.001",
  "engine": "drag_to_target@1",
  "entryIds": ["dog-kennel", "rabbit-burrow"],
  "difficulty": 1,
  "prompt": "Help Dheu take the dog and rabbit to the correct homes."
}
```

The recipe is referenced in content/packs/free-animals.json. The compiler and evaluator own response truth; the child moves animals to matching homes. Do not edit generated JSON files.

## 3. Make a focused contribution
On a branch, propose an independently authored extension that uses existing rows and a suitable recipe; for example, choose two different verified animal-home rows for a new matching experience. Use a unique stable ID, actual entry IDs, age-appropriate wording, and existing engine contract. If adding a new fact, supply concept/source/rights and review metadata; do not fabricate reviewed or curriculum status. Add the generated question reference to the appropriate existing pack only after compilation confirms it. Reuse visuals and source provenance.

## 4. Verify
Run npm run compile:content then npm run check. For delivery changes, run npx playwright install chromium and npm run test:e2e or the affected Playwright file after npm run build. Verify gentle retry, small-screen targets, no answer leak, reduced motion and correct independent/assisted evidence. Real child feedback requires anonymised adult-supervised review.

Submit the learning objective, source/rights, test results and remaining human gates in a PR. Do not publish unreviewed educational material. See LEARNING_CONTRIBUTIONS.md and the engine manifest for additional mechanics.
