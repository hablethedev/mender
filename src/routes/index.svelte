<script lang="ts">
  import IconArrowRightFill from "phosphor-icons-svelte/IconArrowRightFill.svelte";
  import IconGithubLogoFill from "phosphor-icons-svelte/IconGithubLogoFill.svelte";
  import UploadZone from "../lib/UploadZone.svelte";

  const repoUrl = "https://github.com/hablethedev/mender";

  let file = $state<File | null>(null);
  let link = $state("");

  function pickFile(picked: File | null) {
    file = picked;
    if (picked) link = "";
  }

  function check(event: SubmitEvent) {
    event.preventDefault();
    console.log(file ?? link.trim());
  }
</script>

<svelte:head>
  <title>Mender</title>
</svelte:head>

<main>
  <header>
    <h1>Mender</h1>
    <p>There's a lot of Scratch, TurboWarp, and PenguinMod projects out there. Want to know if one was made with AI assistance? Upload it here and we'll tell you!</p>
  </header>

  <UploadZone {file} onchange={pickFile} />

  <form onsubmit={check}>
    <input
      type="url"
      aria-label="Project link"
      placeholder="Paste a link to a project."
      required={!file}
      bind:value={link}
      oninput={() => (file = null)}
    />
    <button type="submit">
      Check
      <IconArrowRightFill />
    </button>
  </form>
</main>

<a class="github" href={repoUrl} target="_blank" rel="noreferrer" aria-label="Mender on GitHub">
  <IconGithubLogoFill />
</a>

<style>
  main {
    display: grid;
    gap: 0.5rem;
    width: min(100% - 3rem, 28.125rem);
    margin: auto;
    padding-block: 1.5rem;
  }

  h1 {
    width: fit-content;
    background: linear-gradient(105deg, var(--color-secondary) -67%, var(--color-text));
    background-clip: text;
    color: transparent;
  }

  p {
    font-size: var(--font-size-medium);
  }

  form {
    display: grid;
    gap: 0.5rem;
  }

  input,
  button {
    height: 1.7rem;
    border: 1px solid transparent;
    border-radius: var(--radius-small);
    font-size: var(--font-size-small);
  }

  input {
    --outline: var(--color-secondary);

    padding-inline: 0.3rem;
    background:
      linear-gradient(var(--color-surface), var(--color-surface)) padding-box,
      linear-gradient(167deg, var(--outline), transparent) border-box;
  }

  input:focus {
    --outline: var(--color-primary);
  }

  input::placeholder {
    color: var(--color-text-muted);
    opacity: 1;
  }

  button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.375rem;
    justify-self: end;
    min-width: 8rem;
    padding-inline: 0.25rem;
    border-color: var(--color-primary);
    background: var(--color-surface);
  }

  button:hover {
    background: color-mix(in srgb, var(--color-primary) 18%, var(--color-surface));
  }

  button :global(svg) {
    font-size: 1rem;
  }

  .github {
    position: fixed;
    right: 0.5rem;
    bottom: 0.75rem;
    font-size: 3rem;
    line-height: 0;
    color: var(--color-surface);
  }

  .github:hover {
    color: var(--color-text-muted);
  }

  @media (prefers-reduced-motion: no-preference) {
    button {
      transition: background-color 0.15s;
    }
  }

  @media (min-width: 40rem) {
    form {
      grid-template-columns: 1fr auto;
    }

    button {
      min-width: 0;
    }
  }
</style>
