type VisualProps = {
  id: string;
};

export function Visual({ id }: VisualProps) {
  if (id === "cite") {
    return (
      <div className="visual visual-cite" aria-hidden="true">
        <div className="page" />
        <div className="page two" />
        <div className="mark" />
      </div>
    );
  }

  if (id === "index") {
    return (
      <div className="visual visual-index" aria-hidden="true">
        <div className="dots">
          {Array.from({ length: 40 }, (_, index) => (
            <i key={index} />
          ))}
        </div>
      </div>
    );
  }

  if (id === "quorum") {
    return (
      <div className="visual visual-quorum" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
    );
  }

  if (id === "clerk") {
    return (
      <div className="visual visual-clerk" aria-hidden="true">
        <b />
        <b />
        <b />
        <b />
      </div>
    );
  }

  if (id === "relay") {
    return (
      <div className="visual visual-relay" aria-hidden="true">
        <i />
        <em />
        <i />
      </div>
    );
  }

  return (
    <div className="visual visual-watch" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}
