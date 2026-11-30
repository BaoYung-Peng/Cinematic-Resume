<script setup lang="ts">
import { useTemplateRef } from "vue";
import CreatorResumeSection from "./components/CreatorResumeSection.vue";
import DirectorNoteSection from "./components/DirectorNoteSection.vue";
import ProductionCraftSection from "./components/ProductionCraftSection.vue";
import ScreeningStage from "./components/ScreeningStage.vue";
import { FILM_META } from "./config/screening";

const navItems = [
  { href: "#film", label: "觀看片段" },
  { href: "#note", label: "演出筆記" },
  { href: "#craft", label: "製作技術" },
  { href: "#resume", label: "創作者履歷" },
];

const screeningStage = useTemplateRef("screeningStage");

function handleHeaderAction() {
  document.getElementById("film")?.scrollIntoView({ block: "start" });
  void screeningStage.value?.startPlayback();
}
</script>

<template>
  <div class="min-h-screen bg-[#07090F] text-[#F2EFE9]">
    <header class="border-b border-[#1E2334]">
      <div class="mx-auto flex w-[min(92%,1160px)] items-center justify-between gap-8 py-3.5 sm:py-4">
        <a
          href="#film"
          class="font-[family-name:var(--font-serif-display)] text-lg font-semibold tracking-[0.07em] text-[#F2EFE9] [font-variant:small-caps] transition-colors hover:text-[#CFD6FF] whitespace-nowrap shrink-0 sm:text-xl"
        >
          {{ FILM_META.brand }}
        </a>

        <nav aria-label="主要導覽" class="hidden items-center gap-7 text-sm text-[#B4BACD] md:flex">
          <a
            v-for="item in navItems"
            :key="item.href"
            :href="item.href"
            class="underline-offset-6 transition-colors duration-150 hover:text-[#F2EFE9] hover:underline whitespace-nowrap shrink-0"
          >
            {{ item.label }}
          </a>
        </nav>

        <div class="shrink-0">
          <button
            type="button"
            class="min-h-[40px] cursor-pointer rounded-[2px] border border-[#3B4463] bg-[#111626] px-4 py-2 text-xs font-medium tracking-[0.04em] text-[#E4E8FF] transition-colors duration-150 hover:border-[#8C99FF] hover:bg-[#182038] whitespace-nowrap shrink-0"
            @click="handleHeaderAction"
          >
            重新整理頁面
          </button>
        </div>
      </div>
    </header>

    <main class="mx-auto w-[min(92%,1160px)]">
      <ScreeningStage ref="screeningStage" />
      <DirectorNoteSection />
      <ProductionCraftSection />
      <CreatorResumeSection />
    </main>

    <footer class="border-t border-[#1E2334]">
      <div class="mx-auto flex w-[min(92%,1160px)] flex-wrap items-center justify-between gap-4 py-6 text-xs text-[#9199B2]">
        <span>
          {{ FILM_META.ownerName }}
          <span aria-hidden="true" class="mx-2 text-[#454E6B]">｜</span>
          影像作品集 · {{ FILM_META.seriesTitle }}
        </span>
        <a
          href="#film"
          class="underline-offset-4 transition-colors hover:text-[#F2EFE9] hover:underline whitespace-nowrap shrink-0"
        >
          回到放映頁頂端
        </a>
      </div>
    </footer>
  </div>
</template>
