<script setup lang="ts">
import { ref } from 'vue'
import type { ExperienceGroup } from '@/profile/data'

defineProps<{
  isDark: boolean
  experience: ExperienceGroup[]
}>()

const openKey = ref<string | null>(null)

function isOpen(company: string) {
  return openKey.value === company
}

function toggle(company: string) {
  openKey.value = openKey.value === company ? null : company
}

function onEnter(company: string) {
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    openKey.value = company
  }
}

function onLeave(company: string) {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
  if (openKey.value === company) openKey.value = null
}
</script>

<template>
  <section
    aria-label="Experience of Blessing Alozie"
    class="mb-16"
    itemscope
    itemtype="https://schema.org/Person"
  >
    <h2
      class="text-[11px] uppercase tracking-wider mb-4"
      :class="isDark ? 'text-[#444]' : 'text-[#aaa]'"
      data-writing-label
    >Experience</h2>
    <ol
      class="list-none p-0 m-0 grid gap-2"
      aria-label="Work history by company"
    >
      <li
        v-for="group in experience"
        :key="group.company"
        itemprop="worksFor"
        itemscope
        itemtype="https://schema.org/Organization"
        data-writing-row
        class="rounded-xl border transition-colors duration-200"
        :class="isDark ? 'border-[#1e1e1c] bg-[#141412]' : 'border-[#e8e5de] bg-white'"
        @pointerenter="onEnter(group.company)"
        @pointerleave="onLeave(group.company)"
      >
        <button
          type="button"
          class="grid w-full min-h-11 grid-cols-[7.25rem_minmax(0,1fr)_auto] items-start gap-x-3 px-3.5 py-3 text-left touch-manipulation sm:grid-cols-[9.25rem_minmax(0,1fr)_auto] sm:gap-x-5"
          :aria-expanded="isOpen(group.company)"
          :aria-controls="`experience-${group.company.replace(/\W+/g, '-').toLowerCase()}`"
          @click="toggle(group.company)"
        >
          <span
            class="pt-0.5 text-[11px] font-medium leading-snug tabular-nums sm:text-[12px]"
            :class="isDark ? 'text-[#85847e]' : 'text-[#77766f]'"
          >{{ group.roles[0]?.period }}</span>
          <span class="min-w-0">
            <span
              class="block text-[13px] font-semibold leading-snug"
              :class="isDark ? 'text-[#e4e1d9]' : 'text-[#1a1a1a]'"
              itemprop="name"
            >{{ group.company }}</span>
            <span itemprop="jobTitle" class="mt-1 block text-[12px] leading-snug" :class="isDark ? 'text-[#999892]' : 'text-[#666660]'">
              {{ group.roles[0]?.role }}<template v-if="group.detail"> · {{ group.detail }}</template>{{ group.roles.length > 1 ? ` · +${group.roles.length - 1}` : '' }}
            </span>
          </span>
          <span
            class="mt-0.5 shrink-0 text-[13px]"
            :class="isDark ? 'text-[#777670]' : 'text-[#888780]'"
            aria-hidden="true"
          >{{ isOpen(group.company) ? '−' : '+' }}</span>
        </button>

        <div
          :id="`experience-${group.company.replace(/\W+/g, '-').toLowerCase()}`"
          class="grid transition-[grid-template-rows] duration-200 ease-out"
          :class="isOpen(group.company) ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
        >
          <div class="overflow-hidden">
            <div
              class="border-t px-3.5 pt-2.5"
              :class="isDark ? 'border-[#1e1e1c]' : 'border-[#e8e5de]'"
            >
              <p
                class="mb-2 text-[12px] leading-[1.55]"
                :class="isDark ? 'text-[#888]' : 'text-[#666]'"
              >{{ group.summary }}</p>
              <div class="mb-3 flex flex-wrap items-center gap-3">
                <RouterLink
                  v-if="group.page"
                  :to="group.page"
                  class="inline-block text-[11px] font-medium underline-offset-2 hover:underline"
                  :class="isDark ? 'text-[#e8e5de]' : 'text-[#1a1a1a]'"
                >Read more</RouterLink>
                <a
                  v-if="group.url"
                  :href="group.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-block text-[11px] font-medium underline-offset-2 hover:underline"
                  :class="isDark ? 'text-[#888]' : 'text-[#777]'"
                  itemprop="url"
                >Visit site</a>
              </div>
            </div>
          </div>
        </div>
      </li>
    </ol>
  </section>
</template>
