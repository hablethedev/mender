<script lang="ts">
  import { Router } from "sv-router";
  import "sv-router/generated";
</script>

<Router base={import.meta.env.VITE_BASE_PATH || ""} />
