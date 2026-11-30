<script setup lang="ts">
import { DIRECTOR_NOTE } from "../config/screening";
</script>

<template>
  <section
    id="note"
    aria-labelledby="note-heading"
    class="scroll-mt-20 border-t border-[#222738] py-12 sm:py-16 lg:py-20"
  >
    <div class="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <!-- 左側章節索引 -->
      <div class="lg:col-span-4">
        <p class="font-[family-name:var(--font-mono-code)] text-xs tracking-[0.14em] text-[#9BA6E8]">
          {{ DIRECTOR_NOTE.kicker }}
        </p>
        <h2
          id="note-heading"
          class="mt-2 font-[family-name:var(--font-serif-display)] text-2xl font-semibold tracking-[0.04em] text-[#F2EFE9] sm:text-3xl"
        >
          {{ DIRECTOR_NOTE.heading }}
        </h2>
        <p class="mt-3 text-xs leading-relaxed text-[#8D95AE]">
          聚焦瞬間 · 前輩質問後的半拍靜止
        </p>
      </div>

      <!-- 右側核心台詞、導演陳述與三拍演出拆解 -->
      <div class="lg:col-span-8">
        <blockquote class="font-[family-name:var(--font-serif-display)] text-2xl leading-[1.45] font-normal tracking-[0.03em] text-[#CFD6FF] sm:text-3xl lg:text-[2.15rem] [text-wrap:balance]">
          {{ DIRECTOR_NOTE.quote }}
        </blockquote>

        <p class="mt-5 max-w-[66ch] text-base leading-[1.85] text-[#D1D5E2]">
          {{ DIRECTOR_NOTE.body }}
        </p>

        <!-- 鏡頭節奏拆解：純排版分隔線，無膠囊、無裝飾圓點 -->
        <ol class="mt-9 grid gap-6 border-t border-[#1D2233] pt-7 sm:grid-cols-3">
          <li v-for="beat in DIRECTOR_NOTE.beats" :key="beat.step" class="space-y-1.5">
            <div class="flex items-baseline gap-2.5">
              <span class="font-[family-name:var(--font-mono-code)] text-xs tabular-nums text-[#8F9BE8]">
                {{ beat.step }}
              </span>
              <h3 class="text-sm font-semibold text-[#F2EFE9]">
                {{ beat.label }}
              </h3>
            </div>
            <p class="text-sm leading-[1.7] text-[#A5ACC2]">
              {{ beat.detail }}
            </p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
