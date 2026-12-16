<script setup>
defineProps({
  categories: {
    type: Array,
    required: true
  },
  selectedCategory: {
    type: String,
    required: true
  },
  searchQuery: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['update:selectedCategory', 'update:searchQuery', 'reset'])
</script>

<template>
  <section class="filter-bar" aria-label="Filtrovanie kurzov">
    <div class="search-box">
      <label for="course-search" class="sr-only">Vyhľadať kurz</label>
      <input
        id="course-search"
        type="text"
        :value="searchQuery"
        placeholder="Hľadať podľa názvu, témy alebo lektora..."
        @input="emit('update:searchQuery', $event.target.value)"
      />
    </div>

    <div class="category-pills">
      <button
        v-for="cat in categories"
        :key="cat"
        type="button"
        class="cat-btn"
        :class="{ active: selectedCategory === cat }"
        @click="emit('update:selectedCategory', cat)"
      >
        {{ cat }}
      </button>
    </div>

    <button
      v-if="searchQuery || selectedCategory !== 'Všetky'"
      type="button"
      class="btn btn-outline"
      @click="emit('reset')"
    >
      Zrušiť filtre
    </button>
  </section>
</template>

<style scoped>
.filter-bar {
  background: #ffffff;
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 1rem;
  margin-bottom: 1.5rem;
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
}

.search-box {
  flex: 1 1 260px;
}

.search-box input {
  width: 100%;
  padding: 0.6rem 0.9rem;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-size: 0.95rem;
}

.search-box input:focus {
  outline: 2px solid #bfdbfe;
  border-color: var(--primary);
}

.category-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.cat-btn {
  padding: 0.42rem 0.85rem;
  border-radius: 999px;
  border: 1px solid var(--border);
  background: #f8fafc;
  color: var(--text);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}

.cat-btn.active {
  background: var(--primary);
  color: #ffffff;
  border-color: var(--primary);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
}
</style>
