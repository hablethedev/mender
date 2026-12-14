<main class="submission">
    <header>
        <h1>Mender</h1>
        <p>Placeholder text</p>
    </header>

    <input class="invisible" type="file" id="filedropper" />
    <label class="filedrop" for="file">
        <span class="hint">Placeholder text. File drop hint here</span>
    </label>
</main>

<style>
    main.submission {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        width: 100%;
        max-width: 550px;
        margin: auto;
    }

    header {
        display: flex;
        flex-direction: column;
        gap: 0.125rem;
    }

    header>h1 {
        translate: -0.22rem; /* Make the M line up with the start of the text because that looks nice. Very nitpicky */
    }

    .filedrop {
        display: flex;
        flex-direction: column;
        align-items: center;
        height: 195px;
        cursor: pointer;
        border: 2px solid transparent;
        border-radius: 8px;
        background: /* Jank */
            linear-gradient(var(--color-surface), var(--color-surface)) padding-box,
            linear-gradient(135deg,transparent -21px,var(--color-secondary) 477px) border-box,
            var(--color-surface)
    }

    .invisible {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        opacity: 0;
    }
</style>
