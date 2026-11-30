<script setup lang="ts">
import { DIRECTOR_NOTE } from "../config/screening";
</script>

<template>
  <section
    id="note"
    aria-labelledby="note-heading"
    class="portfolio-section"
  >
    <div class="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div class="lg:col-span-4">
        <p lang="en" class="section-kicker">{{ DIRECTOR_NOTE.kicker }}</p>
        <h2 id="note-heading" class="section-heading">{{ DIRECTOR_NOTE.heading }}</h2>
      </div>

      <div class="lg:col-span-8">
        <blockquote class="font-[family-name:var(--font-serif-display)] text-2xl leading-[1.45] font-normal tracking-[0.03em] text-[#CFD6FF] sm:text-3xl lg:text-[2.15rem] [text-wrap:balance]">
          {{ DIRECTOR_NOTE.quote }}
        </blockquote>

        <div class="mt-6 max-w-[66ch] space-y-4 text-base leading-[1.9] text-[#D1D5E2]">
          <p v-for="paragraph in DIRECTOR_NOTE.paragraphs" :key="paragraph">{{ paragraph }}</p>
        </div>

        <p class="mt-7 border-l-2 border-[#5967A5] pl-4 text-sm leading-relaxed text-[#B6BFE1]">
          {{ DIRECTOR_NOTE.status }}
        </p>
      </div>
    </div>
  </section>
</template>
