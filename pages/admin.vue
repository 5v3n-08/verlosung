<template>
  <div class="d-flex flex-column align-center justify-space-around h-100">
    <v-card class="w-50">
      <v-card-item>
        <h1 class="d-flex justify-center">Eingabe:</h1>
        <v-text-field
          class="mt-5"
          type="number"
          v-model="number"
          @keyup.enter="setNewNumber"
        />
        <v-btn
          block
          class="d-flex justify-center"
          size="large"
          variant="tonal"
          @click="setNewNumber"
        >
          Absenden
        </v-btn>
      </v-card-item>
    </v-card>
    <v-card class="w-50">
      <v-card-item>
        <div class="d-flex justify-space-between flex-column">
          <div class="d-flex justify-space-between">
            <h1>Aktuelle Zahl:</h1>
            <v-chip v-if="currentNumber" size="x-large" class="pr-0 ma-1">
              <h3>{{ currentNumber.value }}</h3>
              <v-btn
                class="ml-4 text-red"
                variant="tonal"
                icon="mdi-delete"
                @click="deleteNumber(currentNumber.id)"
              ></v-btn>
            </v-chip>
          </div>
          <div class="d-flex justify-space-between">
            <h1>Verlauf:</h1>
            <div class="ml-10">
              <v-chip
                v-for="number in history"
                :key="number.id"
                size="x-large"
                class="pr-0 ma-1"
              >
                <h3>{{ number.value }}</h3>
                <v-btn
                  class="ml-4 text-red"
                  variant="tonal"
                  icon="mdi-delete"
                  @click="deleteNumber(number.id)"
                ></v-btn>
              </v-chip>
            </div>
          </div>
        </div>
        <div class="d-flex justify-center align-center">
          <v-btn class="mt-5" variant="tonal" @click="clearAndSave">
            Löschen & Verlauf exportieren
          </v-btn>
        </div>
      </v-card-item>
    </v-card>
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
    const number = ref<number>();
    const currentNumber = ref<History | undefined>(undefined);
    const history = ref<HistoryList>([]);

    onMounted(() => {
      setTimeout(async () => {
        const response = await useFetch("/api/numbers");
        console.log(response);
        currentNumber.value = response.data.value?.number;
        history.value = response.data.value?.history.reverse() ?? [];
      }, 1000);
    });

    const setNewNumber = async () => {
      const response = await useFetch("/api/numbers", {
        method: "POST",
        body: { number: number.value },
      });

      currentNumber.value = response.data.value?.number;
      history.value = response.data.value?.history.reverse() ?? [];
      number.value = undefined;
    };

    const deleteNumber = async (id: string) => {
      const response = await useFetch("/api/numbers", {
        method: "DELETE",
        body: { id: id },
      });

      currentNumber.value = response.data.value?.number;
      history.value = response.data.value?.history.reverse() ?? [];
    };

    const clearAndSave = async () => {
      const response = await useFetch("/api/numbers", {
        method: "PATCH",
      });

      currentNumber.value = response.data.value?.number;
      history.value = response.data.value?.history.reverse() ?? [];
      number.value = undefined;
    };

    return {
      number,
      setNewNumber,
      currentNumber,
      history,
      deleteNumber,
      clearAndSave,
    };
  },
});
</script>

<style lang="css">
body {
  margin: 0px !important;
  height: 100vh;
  #__nuxt {
    height: 100%;
  }

  .v-field input {
    text-align: center;
    font-size: 24px;
  }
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
    font-size: 212px;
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
