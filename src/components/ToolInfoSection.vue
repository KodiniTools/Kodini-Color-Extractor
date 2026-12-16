<script setup lang="ts">
/**
 * Factual information block below the extractor on /app: what the tool does,
 * when to use HEX, RGB or HSL, how images are processed, and links to related
 * KodiniTools image tools. Purely presentational; all texts come from i18n.
 */
import { computed } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t, locale } = useI18n()

const features = ['Dominant', 'Pick', 'Copy', 'Export', 'Edit', 'Reuse'].map((key) => ({
  key,
  titleKey: `infoFeature${key}Title`,
  textKey: `infoFeature${key}Text`,
}))

const formats = [
  { term: 'HEX', textKey: 'infoFormatHexText' },
  { term: 'RGB', textKey: 'infoFormatRgbText' },
  { term: 'HSL', textKey: 'infoFormatHslText' },
]

/** Other KodiniTools apps on the same site. English pages take ?lang=en. */
const RELATED_TOOLS = [
  { key: 'Collage', url: 'https://kodinitools.com/collagemaker/' },
  { key: 'Batch', url: 'https://kodinitools.com/bilderseriebearbeiten/' },
  { key: 'Favicon', url: 'https://kodinitools.com/favicon-tool/' },
] as const

const tools = computed(() =>
  RELATED_TOOLS.map((tool) => ({
    key: tool.key,
    href: locale.value === 'en' ? `${tool.url}?lang=en` : tool.url,
    titleKey: `infoTool${tool.key}Title`,
    textKey: `infoTool${tool.key}Text`,
  }))
)
</script>

<template>
  <section class="tool-info" aria-labelledby="tool-info-title">
    <div class="tool-info-inner">
      <h2 id="tool-info-title" class="tool-info-title">{{ t('infoTitle') }}</h2>
      <p class="tool-info-lead">{{ t('infoIntro') }}</p>

      <h3 class="tool-info-heading">{{ t('infoFeaturesTitle') }}</h3>
      <ul class="tool-info-features">
        <li v-for="f in features" :key="f.key" class="tool-info-card">
          <h4 class="tool-info-card-title">{{ t(f.titleKey) }}</h4>
          <p class="tool-info-text">{{ t(f.textKey) }}</p>
        </li>
      </ul>

      <h3 class="tool-info-heading">{{ t('infoFormatsTitle') }}</h3>
      <dl class="tool-info-formats">
        <div v-for="f in formats" :key="f.term" class="tool-info-card">
          <dt class="tool-info-format-term">{{ f.term }}</dt>
          <dd class="tool-info-text">{{ t(f.textKey) }}</dd>
        </div>
      </dl>

      <div class="tool-info-privacy">
        <svg
          class="tool-info-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
        <div>
          <h3 class="tool-info-heading tool-info-heading-inline">{{ t('infoPrivacyTitle') }}</h3>
          <p class="tool-info-text">{{ t('infoPrivacyText') }}</p>
        </div>
      </div>

      <h3 class="tool-info-heading">{{ t('infoMoreToolsTitle') }}</h3>
      <p class="tool-info-text">{{ t('infoMoreToolsIntro') }}</p>
      <ul class="tool-info-tools">
        <li v-for="tool in tools" :key="tool.key">
          <a :href="tool.href" class="tool-info-card tool-info-link" :data-tool="tool.key">
            <span class="tool-info-card-title tool-info-link-title">
              {{ t(tool.titleKey) }}
              <svg
                class="tool-info-arrow"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.8"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </span>
            <span class="tool-info-text tool-info-link-text">{{ t(tool.textKey) }}</span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.tool-info {
  padding: var(--ds-space-8) var(--ds-space-4) var(--ds-space-12);
  color: var(--ds-text);
}

.tool-info-inner {
  max-width: 1240px;
  margin: 0 auto;
}

.tool-info-title {
  margin: 0 0 var(--ds-space-3);
  font-size: var(--ds-text-2xl);
  font-weight: var(--ds-weight-regular);
  line-height: var(--ds-leading-tight);
  letter-spacing: var(--ds-tracking-tight);
}

.tool-info-lead {
  margin: 0;
  max-width: 72ch;
  font-size: var(--ds-text-lg);
  line-height: var(--ds-leading);
  color: var(--ds-text-2);
}

.tool-info-heading {
  margin: var(--ds-space-8) 0 var(--ds-space-4);
  font-size: var(--ds-text-xl);
  font-weight: var(--ds-weight-regular);
  line-height: var(--ds-leading-tight);
}

.tool-info-heading-inline {
  margin: 0 0 var(--ds-space-2);
}

.tool-info-features,
.tool-info-formats,
.tool-info-tools {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: var(--ds-space-4);
  margin: 0;
  padding: 0;
  list-style: none;
}

.tool-info-tools {
  margin-top: var(--ds-space-4);
}

.tool-info-card {
  display: block;
  height: 100%;
  padding: var(--ds-space-4) var(--ds-space-5);
  border: var(--ds-border-width) solid var(--ds-border);
  border-radius: var(--ds-radius-lg);
  background: var(--ds-surface-1);
}

.tool-info-card-title,
.tool-info-format-term {
  display: block;
  margin: 0 0 var(--ds-space-2);
  font-size: var(--ds-text-lg);
  font-weight: var(--ds-weight-regular);
  line-height: var(--ds-leading-tight);
  color: var(--ds-text);
}

.tool-info-text {
  margin: 0;
  font-size: var(--ds-text-md);
  line-height: var(--ds-leading);
  color: var(--ds-text-2);
}

.tool-info-privacy {
  display: flex;
  gap: var(--ds-space-4);
  align-items: flex-start;
  margin-top: var(--ds-space-8);
  padding: var(--ds-space-5);
  border: var(--ds-border-width) solid var(--ds-border);
  border-radius: var(--ds-radius-lg);
  background: var(--ds-surface-1);
}

.tool-info-icon {
  flex: none;
  width: var(--ds-icon-md);
  height: var(--ds-icon-md);
  color: var(--ds-link);
}

.tool-info-link {
  text-decoration: none;
  transition: var(--app-transition-colors);
}

.tool-info-link-title {
  display: inline-flex;
  align-items: center;
  gap: var(--ds-space-2);
  color: var(--ds-link);
}

.tool-info-link-text {
  display: block;
}

.tool-info-arrow {
  width: var(--ds-icon-sm);
  height: var(--ds-icon-sm);
}

.tool-info-link:hover {
  border-color: var(--ds-accent);
}

.tool-info-link:focus-visible {
  outline: none;
  box-shadow: var(--ds-focus-ring);
}

@media (max-width: 600px) {
  .tool-info {
    padding: var(--ds-space-6) var(--ds-space-3) var(--ds-space-10);
  }

  .tool-info-privacy {
    flex-direction: column;
  }
}
</style>
