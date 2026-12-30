import { useInView } from "motion/react";
import { Component, Suspense, useRef } from "react";

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

// Hosts a WebGL scene: mounts it when close, pauses it off screen, and leaves
// the plain page standing if WebGL is unavailable.
export default function Scene({ className, children }) {
  const ref = useRef(null);
  const near = useInView(ref, { once: true, margin: "600px" });
  const active = useInView(ref);
  return (
    <div ref={ref} className={className} aria-hidden="true">
      <Boundary>
        <Suspense fallback={null}>{near && children(active)}</Suspense>
      </Boundary>
    </div>
  );
}
