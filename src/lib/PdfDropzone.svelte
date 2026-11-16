<script lang="ts">
  type Props = {
    /** The framework this example is written in, shown on the page. */
    framework: string;
    /** Why the last file did not open, if it did not. */
    error?: string;
    onfile: (file: File) => void;
  };
  // The landing page: takes a PDF from the file picker or a drop.
  let { framework, error, onfile }: Props = $props();

  let dragging = $state(false);

  function onchange(event: Event & { currentTarget: HTMLInputElement }) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = ''; // so choosing the same file again fires `change`
    if (file) onfile(file);
  }

  function ondragover(event: DragEvent) {
    event.preventDefault(); // allow the drop
    dragging = true;
  }

  function ondrop(event: DragEvent) {
    event.preventDefault(); // keep the browser from opening the file itself
    dragging = false;
    const file = event.dataTransfer?.files[0];
    if (file) onfile(file);
  }
</script>

<main class="landing">
  <div class="landing-lockup" aria-hidden="true">
    <span class="brand-mark"></span>
    <span>+</span>
    <span class="framework-mark"></span>
  </div>
  <a class="brand" href="https://kernstra.com/web-sdk">Kernstra PDF Web SDK</a>
  <p class="landing-framework">{framework} example</p>
  <h1>Open a PDF to view, annotate and edit it</h1>
  <p class="landing-lead">
    The Kernstra PDF Web SDK running in a {framework} app. Your file stays in the browser: nothing
    is uploaded.
  </p>
  <label
    class="dropzone"
    data-dragging={dragging}
    {ondragover}
    ondragleave={() => (dragging = false)}
    {ondrop}
  >
    <input type="file" accept="application/pdf,.pdf" {onchange} />
    <strong>Drop a PDF here</strong>
    <span>or <u>choose a file</u></span>
  </label>
  {#if error}
    <p class="landing-error" role="alert">{error}</p>
  {/if}
  <p class="landing-links">
    <a href="https://kernstra.com/web-sdk/get-started">Get started</a>
    <a href="https://kernstra.com/docs/web-sdk">Documentation</a>
    <a href="https://kernstra.com/">kernstra.com</a>
  </p>
</main>
