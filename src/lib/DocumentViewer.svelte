<script lang="ts">
  import { onMount } from 'svelte';
  import { PDFDocument, PDFViewer } from '@kernstra/pdf-web-sdk';
  import { initKernstra } from './kernstra';

  type Props = { file: File; onerror: (file: File, error: unknown) => void };
  // Opens its file once: wrap it in {#key file} to switch documents.
  let { file, onerror }: Props = $props();
  let el: HTMLDivElement;

  onMount(() => {
    let destroyed = false;
    let doc: PDFDocument | undefined;
    let viewer: PDFViewer | undefined;

    (async () => {
      await initKernstra();
      const opened = await PDFDocument.fromFile(file);
      if (destroyed) return opened.close();
      doc = opened;
      viewer = new PDFViewer(el, doc);
    })().catch((error) => {
      if (!destroyed) onerror(file, error);
    });

    return () => {
      destroyed = true;
      viewer?.destroy();
      void doc?.close();
    };
  });
</script>

<!-- The container needs a height: .viewer fills what the header leaves. -->
<div bind:this={el} class="viewer"></div>
