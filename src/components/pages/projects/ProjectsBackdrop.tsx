export default function ProjectsBackdrop() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url('/images/projects/dots.jpg')] bg-left-top bg-repeat opacity-50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,transparent_0%,rgba(5,7,13,0.2)_30%,rgba(5,7,13,0.88)_72%,#05070d_100%)]"
      />
    </>
  );
}
