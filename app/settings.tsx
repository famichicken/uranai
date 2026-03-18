import { StyleSheet, View, Text, ScrollView, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { CosmicBackground } from '../src/components/CosmicBackground';
import { GlassCard } from '../src/components/GlassCard';
import { usePurchaseStore } from '../src/stores/purchase-store';

export default function SettingsScreen() {
  const router = useRouter();
  const { entitlements, isRestoring, restore } = usePurchaseStore();

  const handleRestore = async () => {
    try {
      await restore();
      Alert.alert('復元完了', '購入情報を復元しました');
    } catch {
      Alert.alert('エラー', '購入情報の復元に失敗しました');
    }
  };

  return (
    <CosmicBackground>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
      >
        <View style={styles.topBar}>
          <Pressable onPress={() => router.back()}>
            <Text style={styles.closeText}>✕ 閉じる</Text>
          </Pressable>
        </View>

        <View style={styles.header}>
          <Text style={styles.title}>設定</Text>
        </View>

        <Text style={styles.sectionTitle}>追加コンテンツ</Text>

        <GlassCard style={styles.iapCard}>
          <View style={styles.iapRow}>
            <View style={styles.iapInfo}>
              <Text style={styles.iapName}>数秘術パック</Text>
              <Text style={styles.iapPrice}>¥320</Text>
            </View>
            <View
              style={[
                styles.statusBadge,
                entitlements.numerology && styles.statusActive,
              ]}
            >
              <Text style={styles.statusText}>
                {entitlements.numerology ? '購入済み' : '未購入'}
              </Text>
            </View>
          </View>
        </GlassCard>

        <GlassCard style={styles.iapCard}>
          <View style={styles.iapRow}>
            <View style={styles.iapInfo}>
              <Text style={styles.iapName}>相性診断パック</Text>
              <Text style={styles.iapPrice}>¥320</Text>
            </View>
            <View
              style={[
                styles.statusBadge,
                entitlements.compatibility && styles.statusActive,
              ]}
            >
              <Text style={styles.statusText}>
                {entitlements.compatibility ? '購入済み' : '未購入'}
              </Text>
            </View>
          </View>
        </GlassCard>

        <GlassCard style={styles.iapCard}>
          <View style={styles.iapRow}>
            <View style={styles.iapInfo}>
              <Text style={styles.iapName}>プレミアム鑑定</Text>
              <Text style={styles.iapPrice}>¥480</Text>
            </View>
            <View
              style={[
                styles.statusBadge,
                entitlements.premium && styles.statusActive,
              ]}
            >
              <Text style={styles.statusText}>
                {entitlements.premium ? '購入済み' : '未購入'}
              </Text>
            </View>
          </View>
        </GlassCard>

        <GlassCard style={styles.iapCard}>
          <View style={styles.iapRow}>
            <View style={styles.iapInfo}>
              <Text style={styles.iapName}>履歴無制限</Text>
              <Text style={styles.iapPrice}>¥240</Text>
            </View>
            <View
              style={[
                styles.statusBadge,
                entitlements.unlimitedHistory && styles.statusActive,
              ]}
            >
              <Text style={styles.statusText}>
                {entitlements.unlimitedHistory ? '購入済み' : '未購入'}
              </Text>
            </View>
          </View>
        </GlassCard>

        <Pressable
          style={styles.restoreButton}
          onPress={handleRestore}
          disabled={isRestoring}
        >
          <Text style={styles.restoreText}>
            {isRestoring ? '復元中...' : '購入情報を復元する'}
          </Text>
        </Pressable>

        <Text style={styles.sectionTitle}>アプリ情報</Text>

        <GlassCard style={styles.infoCard}>
          <Text style={styles.infoLabel}>バージョン</Text>
          <Text style={styles.infoValue}>1.0.0</Text>
        </GlassCard>

        <GlassCard style={styles.infoCard}>
          <Text style={styles.infoLabel}>アプリ名</Text>
          <Text style={styles.infoValue}>TENARAI（テナライ）</Text>
        </GlassCard>
      </ScrollView>
    </CosmicBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  topBar: {
    marginBottom: 16,
  },
  closeText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 15,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '300',
    letterSpacing: 4,
  },
  sectionTitle: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 11,
    letterSpacing: 4,
    textTransform: 'uppercase',
    marginBottom: 12,
    marginTop: 24,
  },
  iapCard: {
    marginBottom: 8,
  },
  iapRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iapInfo: {
    flex: 1,
  },
  iapName: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 2,
  },
  iapPrice: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 13,
  },
  statusBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusActive: {
    backgroundColor: 'rgba(52, 211, 153, 0.15)',
  },
  statusText: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
  },
  restoreButton: {
    alignItems: 'center',
    paddingVertical: 14,
    marginTop: 8,
  },
  restoreText: {
    color: '#a78bfa',
    fontSize: 14,
    fontWeight: '500',
  },
  infoCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoLabel: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 14,
  },
  infoValue: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
  },
});
