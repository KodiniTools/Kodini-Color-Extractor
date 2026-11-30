<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from '../composables/useI18n'
import { useHandoffStore } from '../stores/handoff'

const { t, locale } = useI18n()
// The guide article exists in both languages.
const blogUrl = computed(() =>
  locale.value === 'en'
    ? 'https://kodinitools.com/en/blog/color-extractor-palette-generator/'
    : 'https://kodinitools.com/blog/farbextraktor-farbpalette/'
)
const galleryCount = computed(() => useHandoffStore().images.length)
</script>

<template>
  <nav class="landing-nav">
    <div class="nav-container">
      <div class="nav-links">
        <router-link to="/" class="nav-link">{{ t('navHome') }}</router-link>
        <router-link to="/app" class="nav-link">{{ t('navApp') }}</router-link>
        <router-link to="/app/gallery" class="nav-link">
          {{ t('navGallery') }}
          <span v-if="galleryCount" class="nav-badge" data-testid="gallery-count">{{
            galleryCount
          }}</span>
        </router-link>
        <router-link to="/generator" class="nav-link">{{ t('navGenerator') }}</router-link>
        <router-link to="/faq" class="nav-link">{{ t('navFaq') }}</router-link>
        <a :href="blogUrl" class="nav-link" target="_blank" rel="noopener noreferrer">{{
          t('navBlog')
        }}</a>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.landing-nav {
  position: relative;
  z-index: 50;
  background: var(--ds-surface-1);
  border-bottom: var(--ds-border-width) solid var(--ds-border);
  transition: var(--app-transition-colors);
}

.nav-container {
  max-width: var(--ds-container);
  margin: 0 auto;
  padding: var(--ds-space-3) var(--ds-space-6);
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--ds-space-2);
}

.nav-link {
  display: inline-flex;
  align-items: center;
  height: var(--ds-control-md);
  padding: 0 var(--ds-space-4);
  text-decoration: none;
  color: var(--ds-text-2);
  font-size: var(--ds-text-md);
  font-weight: var(--ds-weight-medium);
  border-radius: var(--ds-radius-sm);
  transition: var(--app-transition-colors);
}

.nav-link:hover {
  color: var(--ds-text);
  background: var(--ds-surface-2);
}

.nav-link:focus-visible {
  outline: none;
  box-shadow: var(--ds-focus-ring);
}

.nav-badge {
  margin-left: var(--ds-space-1);
  min-width: 18px;
  padding: 0 5px;
  border-radius: var(--ds-radius-full);
  background: var(--ds-accent);
  color: var(--ds-on-accent);
  font-size: var(--ds-text-xs);
  font-weight: var(--ds-weight-semibold);
  line-height: 18px;
  text-align: center;
}

.nav-link.router-link-active {
  color: var(--ds-text);
  background: var(--ds-surface-2);
}

@media (max-width: 768px) {
  .nav-container {
    padding: var(--ds-space-2) var(--ds-space-4);
  }

  .nav-links {
    gap: var(--ds-space-1);
  }

  .nav-link {
    padding: 0 var(--ds-space-3);
    font-size: var(--ds-text-sm);
  }
}

@media (max-width: 480px) {
  .nav-container {
    padding: var(--ds-space-2) var(--ds-space-3);
  }

  .nav-link {
    padding: 0 var(--ds-space-2);
    font-size: var(--ds-text-xs);
  }
}
</style>
