import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Image, Pressable, ScrollView, Text, View } from "react-native";

import { FontAwesome5, Ionicons, MaterialIcons } from "@expo/vector-icons";

import ErrorMessage from "../components/ErrorMessage";
import Loading from "../components/Loading";
import MemberCard from "../components/MemberCard";
import NewsCard from "../components/NewsCard";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";
import { getFavoriteIds, toggleFavorite } from "../services/favoriteService";
import { getMembers } from "../services/memberService";
import { getLatestNews } from "../services/newsService";
import { styles } from "../styles/HomeStyle";
import type { Member } from "../types/member";
import type { NewsItem } from "../types/news";

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const [statusMessage, setStatusMessage] = useState(
    "Menghubungkan ke server...",
  );
  const [members, setMembers] = useState<Member[]>([]);
  const [newsItems, setNewsItems] = useState<NewsItem[]>([]);
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [apiError, setApiError] = useState("");
  const [newsError, setNewsError] = useState("");

  const loadDashboardData = async () => {
    setIsLoading(true);
    setApiError("");

    try {
      const [memberData, savedFavorites] = await Promise.all([
        getMembers(),
        getFavoriteIds(),
      ]);

      setMembers(memberData);
      setFavoriteIds(savedFavorites);
      setStatusMessage("Data anggota berhasil dimuat dari External API.");

      setNewsError("");

      getLatestNews()
        .then((items) => setNewsItems(items))
        .catch((error: unknown) => {
          setNewsError(
            error instanceof Error ? error.message : "Gagal memuat berita.",
          );
        });
    } catch (error) {
      setApiError(
        error instanceof Error
          ? error.message
          : "Gagal mengambil data dari server.",
      );
      setStatusMessage("Tidak dapat terhubung ke server.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleToggleFavorite = async (id: number) => {
    try {
      const updatedIds = await toggleFavorite(id);
      setFavoriteIds(updatedIds);
    } catch {
      Alert.alert("Gagal", "Data favorit tidak dapat disimpan.");
    }
  };

  const showPopup = (title: string, message: string) => {
    Alert.alert(title, message);
  };

  const features = [
    { id: 1, icon: "⚡", title: "Fast Registration" },
    { id: 2, icon: "📱", title: "QR Attendance" },
    { id: 3, icon: "📊", title: "Progress Tracking" },
    { id: 4, icon: "🔔", title: "Smart Notification" },
  ];

  const events = [
    "Open Recruitment 2026",
    "Organization Introduction",
    "Leadership Training",
  ];

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {/* HERO */}
      <View style={styles.hero}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}
        />

        <Text style={styles.heroTitle}>Smart QR Onboarding</Text>

        <Text style={styles.heroSubtitle}>
          Digitalize Your Organization Journey
        </Text>

        <Text
          style={{
            color: "#94A3B8",
            marginTop: 8,
            textAlign: "center",
          }}
        >
          {statusMessage}
        </Text>

        <Text
          style={{
            color: "#CBD5E1",
            marginTop: 8,
            textAlign: "center",
          }}
        >
          Login: {user?.email}
        </Text>

        <Pressable
          onPress={() => router.push("/secure-vault")}
          style={{
            marginTop: 12,
            padding: 10,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: "#155E75",
          }}
        >
          <Text
            style={{
              color: "#67E8F9",
              textAlign: "center",
            }}
          >
            Codelab 1 - Secure Vault Demo
          </Text>
        </Pressable>

        <Pressable
          onPress={() => router.push("/missions")}
          style={{
            marginTop: 8,
            padding: 10,
            borderRadius: 10,
            backgroundColor: "#164E63",
          }}
        >
          <Text
            style={{
              color: "white",
              textAlign: "center",
              fontWeight: "700",
            }}
          >
            Buka Organization Missions (Codelab 5)
          </Text>
        </Pressable>

        {/* DEVICE ACCESS */}
        <Pressable
          onPress={() => router.push("/device-access")}
          style={{
            marginTop: 12,
            padding: 12,
            borderRadius: 10,
            backgroundColor: "#0E7490",
          }}
        >
          <Text
            style={{
              color: "white",
              textAlign: "center",
              fontWeight: "700",
            }}
          >
            Device Access
          </Text>
        </Pressable>

        {/* LOGOUT */}
        <Pressable
          onPress={async () => {
            const { error } = await supabase.auth.signOut();

            if (error) {
              Alert.alert("Gagal Logout", error.message);
            }
          }}
          style={{
            marginTop: 8,
            padding: 10,
          }}
        >
          <Text
            style={{
              color: "#FCA5A5",
              textAlign: "center",
              fontWeight: "700",
            }}
          >
            Keluar & Kunci Aplikasi
          </Text>
        </Pressable>
      </View>

      {/* DASHBOARD */}
      <Pressable
        style={styles.dashboardCard}
        onPress={() =>
          showPopup(
            "Dashboard",
            "120 Anggota Aktif, 5 Event Berjalan, Progress 75%",
          )
        }
      >
        <Text style={styles.dashboardTitle}>Welcome Back 👋</Text>

        <View style={styles.dashboardRow}>
          <View>
            <Text style={styles.dashboardNumber}>{members.length || "-"}</Text>
            <Text style={styles.dashboardLabel}>API Members</Text>
          </View>

          <View>
            <Text style={styles.dashboardNumber}>5</Text>
            <Text style={styles.dashboardLabel}>Events</Text>
          </View>

          <View>
            <Text style={styles.dashboardNumber}>75%</Text>
            <Text style={styles.dashboardLabel}>Progress</Text>
          </View>
        </View>
      </Pressable>

      {/* QUICK MENU */}
      <Text style={styles.sectionTitle}>Quick Access</Text>

      <View style={styles.menuContainer}>
        <Pressable
          style={styles.menuCard}
          onPress={() =>
            showPopup("QR Attendance", "Fitur QR sedang dikembangkan.")
          }
        >
          <Ionicons name="qr-code" size={32} color="#06B6D4" />
          <Text style={styles.menuText}>QR Scan</Text>
        </Pressable>

        <Pressable
          style={styles.menuCard}
          onPress={() => router.push("/events")}
        >
          <MaterialIcons name="event" size={32} color="#8B5CF6" />
          <Text style={styles.menuText}>Events</Text>
        </Pressable>

        <Pressable
          style={styles.menuCard}
          onPress={() => router.push("/members")}
        >
          <FontAwesome5 name="users" size={28} color="#22C55E" />
          <Text style={styles.menuText}>Members</Text>
        </Pressable>

        <Pressable
          style={styles.menuCard}
          onPress={() => router.push("/favorite")}
        >
          <Ionicons name="information-circle" size={32} color="#F59E0B" />
          <Text style={styles.menuText}>Favorites</Text>
        </Pressable>
      </View>

      {/* PROGRESS */}
      <View style={styles.progressCard}>
        <Text style={styles.progressTitle}>Onboarding Progress</Text>
        <Text style={styles.progressPercent}>75%</Text>

        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>
      </View>

      {/* FEATURES */}
      <Text style={styles.sectionTitle}>Core Features</Text>

      {features.map((feature) => (
        <Pressable
          key={feature.id}
          style={styles.featureCard}
          onPress={() => showPopup(feature.title, `${feature.title} selected`)}
        >
          <Text style={styles.featureIcon}>{feature.icon}</Text>
          <Text style={styles.featureText}>{feature.title}</Text>
        </Pressable>
      ))}

      {/* EVENTS */}
      <Text style={styles.sectionTitle}>Upcoming Events</Text>

      {events.map((event, index) => (
        <Pressable
          key={index}
          style={styles.eventCard}
          onPress={() =>
            router.push({
              pathname: "/docs/[...slug]",
              params: {
                slug: ["events", event.toLowerCase().replace(/\s+/g, "-")],
              },
            })
          }
        >
          <Text style={styles.eventText}>{event}</Text>
        </Pressable>
      ))}

      {/* API MEMBERS */}
      <Text style={styles.sectionTitle}>Members from External API</Text>

      {isLoading ? (
        <Loading message="Mengambil data anggota dari server..." />
      ) : apiError ? (
        <ErrorMessage message={apiError} onRetry={loadDashboardData} />
      ) : (
        <>
          <Text
            style={{
              color: "#94A3B8",
              marginHorizontal: 20,
              marginBottom: 10,
            }}
          >
            {members.length} anggota berhasil diambil dari DummyJSON API.
          </Text>

          {members.slice(0, 3).map((member) => (
            <MemberCard
              key={member.id}
              member={member}
              isFavorite={favoriteIds.includes(member.id)}
              onToggleFavorite={() => handleToggleFavorite(member.id)}
            />
          ))}
        </>
      )}

      {/* LATEST NEWS */}
      <Text style={styles.sectionTitle}>Latest News · External API</Text>

      {newsError ? (
        <ErrorMessage message={newsError} onRetry={loadDashboardData} />
      ) : null}

      {newsItems.length > 0 ? (
        newsItems.map((item) => <NewsCard key={item.id} item={item} />)
      ) : (
        <Text
          style={{
            color: "#94A3B8",
            marginHorizontal: 20,
            marginBottom: 16,
          }}
        >
          Berita belum tersedia. Tekan refresh untuk mencoba kembali.
        </Text>
      )}

      <Pressable
        onPress={loadDashboardData}
        style={{
          marginHorizontal: 20,
          marginBottom: 18,
          padding: 13,
          backgroundColor: "#164E63",
          borderRadius: 12,
        }}
      >
        <Text
          style={{
            color: "white",
            textAlign: "center",
            fontWeight: "700",
          }}
        >
          Refresh Data API
        </Text>
      </Pressable>

      {/* CTA */}
      <View style={styles.ctaCard}>
        <Text style={styles.ctaTitle}>Ready To Join?</Text>

        <Text style={styles.ctaText}>Start your onboarding journey today.</Text>

        <Pressable
          style={styles.ctaButton}
          onPress={() =>
            showPopup(
              "Register",
              "Registrasi akan tersedia pada modul berikutnya.",
            )
          }
        >
          <Text style={styles.ctaButtonText}>Register Now</Text>
        </Pressable>
      </View>

      <Text style={styles.footer}>© 2026 Smart QR Onboarding System</Text>
    </ScrollView>
  );
}
