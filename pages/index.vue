<template>
  <div class="number_container">
    <span :key="currentNumber?.value" class="current_number blink_me">{{
      currentNumber?.value
    }}</span>
    <div class="last_numbers_container">
      <div class="last_number" v-for="number in history" :key="number.id">
        <span>{{ number.value }}</span>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
interface History {
  id: string;
  value: number;
}
type HistoryList = History[];

export default defineComponent({
  setup: async () => {
    const currentNumber = ref<History | undefined>(undefined);
    const history = ref<HistoryList>([]);

    onMounted(() => {
      setInterval(async () => {
        const response = await useFetch("/api/numbers");
        currentNumber.value = response.data.value?.number;
        history.value = response.data.value?.history.reverse() ?? [];
      }, 2500);
    });

    return { currentNumber, history };
  },
});
</script>

<style lang="css">
body {
  margin: 0px !important;
  overflow-y: hidden;
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
}
::-webkit-scrollbar {
  display: none;
}

.blink_me {
  animation: blinker 2s linear 3;
}

@keyframes blinker {
  from {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
  to {
    opacity: 1;
  }
}

.number_container {
  position: relative;
  /* background-color: #001e4b; */
  background-color: black;
  cursor: none;
  height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-around;
  flex-direction: row;
  color: white;
  overflow: hidden;
  /* background-image: url("image.jpeg");
  background-repeat: no-repeat;
  background-size: auto; */
  .current_number {
    font-size: 450px;
    font-weight: bold;
  }

  .last_numbers_container {
    position: absolute;
    top: 0;
    left: 0;
    width: 300px;
    /* width: 100%; */
    /* display: flex; */
    /* justify-content: space-around; */
    /* align-items: center; */
    flex-direction: column;
    font-size: 130px;
    font-weight: bold;
    line-height: 130px;
    letter-spacing: 12px;
    text-align: start;
  }
}
</style>
