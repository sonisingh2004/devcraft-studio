import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <section className="bg-canvas py-24 sm:py-32">
      <Container>
        <div className="max-w-xl">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.14em] text-accent">
            404 · Page Not Found
          </p>
          <h1 className="mt-4 font-display text-4xl font-medium tracking-[-0.025em] text-ink sm:text-5xl">
            This page could not be found.
          </h1>
          <p className="mt-4 text-base leading-[1.7] text-ink-secondary">
            The link may be outdated or the route does not exist. You can return
            to the homepage or explore our services and project concepts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/" variant="primary" size="md">
              Return Home
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/work" variant="secondary" size="md">
              Explore Work
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
