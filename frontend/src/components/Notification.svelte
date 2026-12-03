<script>
  export let message;
  export let type = "success";
</script>

<div class="toast" class:error={type === "error"} role="status" aria-live="polite">
  <span class="toast-icon" aria-hidden="true">{type === "error" ? "!" : "✓"}</span>
  <span>{message}</span>
</div>
