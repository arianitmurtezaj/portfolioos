<script>
  import { onMount } from "svelte";

  let projects = [];
  let loading = true;
  let errorMessage = "";

  onMount(async () => {
    try {
      const response = await fetch("/api/projects");
      if (!response.ok) throw new Error("Projekterne kunne ikke hentes.");
      projects = await response.json();
    } catch (error) {
      errorMessage = error.message;
    } finally {
      loading = false;
    }
  });
</script>

<section class="page-section">
  <div class="page-heading">
    <p class="eyebrow">PERSONLIGT PORTFOLIO</p>
    <h1>Mine <span class="accent-text">projekter.</span></h1>
    <p class="intro">Projekter inden for webudvikling.</p>
  </div>

  <div class="section-heading">
    <h2>Projektoversigt</h2>
    {#if !loading && !errorMessage}<span class="count-label">
        {projects.length} i samlingen
      </span>{/if}
  </div>

  {#if loading}
    <p class="empty-state" role="status">Henter projekter …</p>
  {:else if errorMessage}
    <p class="form-error" role="alert">{errorMessage}</p>
  {:else if projects.length === 0}
    <p class="empty-state">Der er endnu ingen projekter i samlingen.</p>
  {:else}
    <div class="project-grid">
      {#each projects as project (project.id)}
        <article class="project-card">
          <div class="project-card-top">
            <span class="project-icon" aria-hidden="true">&lt;/&gt;</span><span
              class="project-label"
            >
              PROJEKT
            </span>
          </div>
          <h3>{project.title}</h3>
          <p>{project.description || "Ingen beskrivelse."}</p>
        </article>
      {/each}
    </div>
  {/if}
</section>
