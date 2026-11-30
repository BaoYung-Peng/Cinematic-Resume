<script setup lang="ts">
import { ref, useTemplateRef } from "vue";
import { Film, Play, RotateCcw } from "@lucide/vue";
import { FILM_META, SCREENING_CONFIG } from "../config/screening";
import OfficeChiaroscuroCover from "./OfficeChiaroscuroCover.vue";

const { filmUrl: filmHref, posterUrl, stillImageUrl } = SCREENING_CONFIG;
const stillAlt = `${FILM_META.seriesTitle} ${FILM_META.episodeTitle} 正式劇照`;
const video = useTemplateRef<HTMLVideoElement>("video");
const isPlayingView = ref(false);
const statusMessage = ref("");

async function startPlayback() {
  const player = video.value;
  if (!player) return;

  statusMessage.value = "";
  isPlayingView.value = true;
  if (player.error) player.load();
  player.currentTime = 0;

  try {
    await player.play();
  } catch (error) {
    if (!isPlayingView.value || player.error) return;
    if (error instanceof DOMException && error.name === "AbortError") return;
    statusMessage.value = "請使用播放器的播放鍵開始觀看。";
  }
}

function handleReturnToCover() {
  video.value?.pause();
  isPlayingView.value = false;
  statusMessage.value = "";
}

function handleVideoError() {
  isPlayingView.value = false;
  statusMessage.value = `無法載入影片（${filmHref}）。`;
}

defineExpose({ startPlayback });
</script>

<template>
  <section id="film" aria-labelledby="film-heading" class="scroll-mt-20 pb-10 sm:pb-14">
    <div class="flex flex-col gap-1.5 pt-4 pb-4 sm:flex-row sm:items-end sm:justify-between sm:pt-6 sm:pb-5">
      <div>
        <p class="font-[family-name:var(--font-mono-code)] text-xs tracking-[0.14em] text-[#9BA6E8]">
          {{ FILM_META.screeningLabel }}
        </p>
        <h1
          id="film-heading"
          class="mt-1 font-[family-name:var(--font-serif-display)] text-2xl font-semibold tracking-[0.04em] text-[#F2EFE9] sm:text-3xl lg:text-4xl [text-wrap:balance]"
        >
          {{ FILM_META.pageTitle }}
        </h1>
      </div>
      <p class="text-xs text-[#A5ACC2] sm:text-right sm:text-sm">
        {{ FILM_META.roleLine }}
      </p>
    </div>

    <div class="relative isolate aspect-[16/10] min-h-[260px] w-full overflow-hidden border border-[#242A3E] bg-[#06080E] sm:aspect-video sm:max-h-[calc(100svh-172px)]">
      <div v-if="!isPlayingView" class="absolute inset-0">
        <OfficeChiaroscuroCover :still-image-url="stillImageUrl" :still-alt="stillAlt" />

        <div class="relative z-10 flex h-full flex-col justify-end p-5 sm:p-8 lg:p-11">
          <div class="max-w-xl">
            <p class="font-[family-name:var(--font-mono-code)] text-[11px] tracking-[0.12em] text-[#B4BEFF] sm:text-xs">
              {{ FILM_META.seriesTitle }}
            </p>

            <h2 class="mt-1.5 font-[family-name:var(--font-serif-display)] text-3xl leading-[1.12] font-semibold tracking-[0.06em] text-[#F5F2EC] sm:mt-2 sm:text-5xl lg:text-6xl [text-wrap:balance]">
              {{ FILM_META.episodeTitle }}
            </h2>

            <div class="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#D3D8EC] sm:mt-3 sm:text-sm">
              <span>{{ FILM_META.genre }}</span>
              <span aria-hidden="true" class="text-[#697395]">·</span>
              <span class="font-[family-name:var(--font-mono-code)] tabular-nums">
                {{ FILM_META.frameRate }}
              </span>
            </div>

            <div class="mt-4 flex flex-wrap items-center gap-4 sm:mt-6">
              <a
                :href="filmHref"
                class="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[2px] bg-[#CDD4FF] px-5 py-2.5 text-sm font-semibold text-[#0A0D16] transition-colors duration-150 hover:bg-[#E1E6FF] active:translate-y-[0.5px] whitespace-nowrap shrink-0"
                @click.prevent="startPlayback"
              >
                <Play class="h-4 w-4 fill-current" aria-hidden="true" />
                <span>播放</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <video
        v-show="isPlayingView"
        ref="video"
        :src="filmHref"
        :poster="posterUrl"
        :aria-label="FILM_META.videoAriaLabel"
        class="absolute inset-0 h-full w-full bg-[#05060A]"
        controls
        playsinline
        preload="metadata"
        @playing="statusMessage = ''"
        @error="handleVideoError"
      ></video>
    </div>

    <div v-if="isPlayingView" class="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#A5ACC2]">
      <div class="flex min-w-0 items-center gap-2">
        <Film class="h-3.5 w-3.5 shrink-0 text-[#9BA6E8]" aria-hidden="true" />
        <span class="truncate">
          正在放映：{{ FILM_META.episodeTitle }}
        </span>
      </div>
      <div class="flex shrink-0 items-center gap-4">
        <button
          type="button"
          class="inline-flex cursor-pointer items-center gap-1.5 text-[#A5ACC2] underline-offset-4 transition-colors hover:text-[#F2EFE9] hover:underline whitespace-nowrap shrink-0"
          @click="handleReturnToCover"
        >
          <RotateCcw class="h-3.5 w-3.5" aria-hidden="true" />
          <span>返回封面</span>
        </button>
      </div>
    </div>

    <p v-if="statusMessage" role="status" aria-live="polite" class="mt-3 text-sm text-[#D7DCFF]">
      {{ statusMessage }}
    </p>
  </section>
</template>
