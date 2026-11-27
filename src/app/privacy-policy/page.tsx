import { Shell } from "@/components/shell";
import policy from "@/data/policy-content.json";
// This fixed public document is sanitized by scripts/policy-build.mjs; no user HTML is accepted.
export default function Page() {
  return (
    <Shell>
      <main
        className="privacy-page"
        dangerouslySetInnerHTML={{ __html: policy.html }}
      />
    </Shell>
  );
}
