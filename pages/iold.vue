<template>
  <div class="number_container">
    <span class="current_number">{{ currentNumber?.value }}</span>
    <div class="last_numbers_container">
      <div v-for="number in history" :key="number.id">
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
}
.number_container {
  /* background-color: #001e4b; */
  background-color: black;
  height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-around;
  flex-direction: column;
  color: white;
  overflow: hidden;
  /* background-image: url("image.jpeg");
  background-repeat: no-repeat;
  background-size: auto; */
  .current_number {
    font-size: 380px;
    font-weight: bold;
  }

  .last_numbers_container {
    width: 100%;
    display: flex;
    justify-content: space-around;
    align-items: center;
    font-size: 146px;
    font-weight: bold;
  }
}
</style>
