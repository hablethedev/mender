<script lang="ts">
  import { m } from '../lib/paraglide/messages';
  import IconFileArrowUpFill from "phosphor-icons-svelte/IconFileArrowUpFill.svelte";
  import IconXRegular from "phosphor-icons-svelte/IconXRegular.svelte";

  type Props = {
    file: File | null;
    onchange: (file: File | null) => void;
  };

  let { file, onchange }: Props = $props();

  const extensions = [".sb3", ".pmp"];
  const formats = new Intl.ListFormat("en", { type: "disjunction" }).format(extensions);

  let dragging = $state(false);
  let rejected = $state(false);

  function pick(picked: File | undefined) {
    if (!picked) return;

    const name = picked.name.toLowerCase();
    rejected = !extensions.some((extension) => name.endsWith(extension));

    if (!rejected) onchange(picked);
  }

  function choose(event: Event & { currentTarget: HTMLInputElement }) {
    pick(event.currentTarget.files?.[0]);
    event.currentTarget.value = "";
  }

  function dragEnter() {
    dragging = true;
    rejected = false;
  }

  function drop(event: DragEvent) {
    event.preventDefault();
    dragging = false;
    pick(event.dataTransfer?.files[0]);
  }
</script>

<div class="zone" class:dragging class:rejected class:filled={file}>
  <label
    ondragenter={dragEnter}
    ondragover={(event) => event.preventDefault()}
    ondragleave={() => (dragging = false)}
    ondrop={drop}
  >
    <input type="file" accept={extensions.join(",")} onchange={choose} />
    <IconFileArrowUpFill />
    <span class="hint" aria-live="polite">
      {#if rejected}
        {m.submission_filedrop_unsupportedfiletypes({f:formats})}
      {:else if file}
        {file.name}
      {:else}
        <span class="click">{m.submission_filedrop_hint()}</span>
        <span class="tap">{m.submission_filedrop_hint_mobile()}</span>
      {/if}
    </span>
  </label>

  {#if file}
    <button class="clear" type="button" aria-label="Remove file" onclick={() => onchange(null)}>
      <IconXRegular />
    </button>
  {/if}
</div>

<style>
  @property --upload-zone-border-angle {
    syntax: "<angle>";
    inherits: false;
    initial-value: 0deg;
  }

  @property --outline {
    syntax: "<color>";
    inherits: false;
    initial-value: #4a3628;
  }

  .zone {
    --outline: #4a3628;

    transition: --outline 0.15s ease;

    position: relative;
    border: 1px solid transparent;
    border-radius: var(--radius-large);
    background:
      linear-gradient(var(--color-surface), var(--color-surface)) padding-box,
      linear-gradient(135deg, transparent, var(--outline)) border-box;
  }

  .zone::before {
    position: absolute;
    inset: 0;
    border: 1px solid transparent;
    border-radius: inherit;
    background: conic-gradient(
        from var(--upload-zone-border-angle),
        transparent 0deg 280deg,
        var(--color-primary) 320deg 340deg,
        transparent 360deg
      )
      border-box;
    mask:
      linear-gradient(#fff 0 0) padding-box,
      linear-gradient(#fff 0 0);
    mask-composite: exclude;
    animation: border-loop 4s linear infinite;
    content: "";
    pointer-events: none;
  }

  @keyframes border-loop {
    to {
      --upload-zone-border-angle: 1turn;
    }
  }

  .zone:hover,
  .zone.dragging {
    --outline: var(--color-primary);
  }

  .zone.rejected {
    --outline: var(--color-accent);
  }

  .zone:has(input:focus-visible) {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
  }

  label {
    display: grid;
    align-content: center;
    justify-items: center;
    gap: 0.4rem;
    min-height: 17rem;
    padding: 1rem;
    cursor: pointer;
  }

  label :global(svg) {
    font-size: 5rem;
  }

  input {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
  }

  .hint {
    max-width: 100%;
    font-size: var(--font-size-small);
    color: var(--color-text-muted);
    text-align: center;
    overflow-wrap: anywhere;
    pointer-events: none;
  }

  .zone.filled .hint {
    color: var(--color-text);
  }

  .zone.rejected .hint {
    color: var(--color-accent);
  }

  @media (prefers-reduced-motion: reduce) {
    .zone::before {
      animation: none;
    }
  }

  .tap {
    display: none;
  }

  .clear {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    padding: 0.25rem;
    border-radius: var(--radius-small);
    color: var(--color-text-muted);
    line-height: 0;
  }

  .clear:hover {
    color: var(--color-text);
  }

  .clear :global(svg) {
    font-size: 1rem;
  }

  @media (pointer: coarse) {
    .click {
      display: none;
    }

    .tap {
      display: inline;
    }
  }

  @media (min-width: 40rem) {
    label {
      min-height: 20rem;
    }
  }
</style>