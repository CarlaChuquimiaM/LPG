import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Video } from "@/app/_componentes/video";

const conVideo = { url: "/videos/seguridad.mp4", duracion: "1:00", portada: "/images/negocio/video-seguridad.jpg" };

describe("Video", () => {
  it("CON-14 - Portada del video", () => {
    const { container } = render(<Video video={conVideo} titulo="Seguridad" className="" />);
    expect(screen.getByText("Seguridad · 1:00")).toBeInTheDocument();
    expect(container.querySelector("video")).toBeNull();
  });

  it("CON-15 - Reproducir el video", async () => {
    const usuario = userEvent.setup();
    const { container } = render(<Video video={conVideo} titulo="Seguridad" className="" />);
    await usuario.click(screen.getByRole("button", { name: "Ver video: Seguridad · 1:00" }));
    const video = container.querySelector("video");
    expect(video).toHaveAttribute("src", "/videos/seguridad.mp4");
    expect(video).toHaveAttribute("poster", "/images/negocio/video-seguridad.jpg");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("CON-16 - Video sin archivo todavía", () => {
    render(<Video video={{ ...conVideo, url: null }} titulo="Seguridad" className="" />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.getByText("Seguridad · 1:00")).toBeInTheDocument();
  });
});
