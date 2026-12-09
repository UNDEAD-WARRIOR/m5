import AsyncStorage from "@react-native-async-storage/async-storage";

const FAVORITE_KEY = "@smart_qr_favorite_members";

export async function getFavoriteIds(): Promise<number[]> {
  try {
    const savedValue = await AsyncStorage.getItem(FAVORITE_KEY);
    return savedValue ? (JSON.parse(savedValue) as number[]) : [];
  } catch (error) {
    console.error("Gagal membaca data favorit:", error);
    return [];
  }
}

export async function toggleFavorite(id: number): Promise<number[]> {
  const currentIds = await getFavoriteIds();
  const updatedIds = currentIds.includes(id)
    ? currentIds.filter((favoriteId) => favoriteId !== id)
    : [...currentIds, id];

  await AsyncStorage.setItem(FAVORITE_KEY, JSON.stringify(updatedIds));
  return updatedIds;
}
