// =============================================================================
// TENARAI - Settings Screen
// =============================================================================

import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import CosmicBackground from '../src/components/CosmicBackground';
import GlassCard from '../src/components/GlassCard';
import { useHistoryStore } from '../src/stores/history-store';
import { usePurchaseStore } from '../src/stores/purchase-store';

const APP_VERSION = '1.0.0';

const IAP_PACKS = [
  {
    id: 'numerology',
    name: '数秘術パック',
    description: '数秘術による占い機能をアンロック',
    price: '¥480',
  },
  {
    id: 'compatibility',
    name: '相性診断パック',
    description: '二人の手相から相性を診断',
    price: '¥480',
  },
  {
    id: 'premium',
    name: 'プレミアムパック',
    description: 'すべての機能をアンロック',
    price: '¥980',
  },
  {
    id: 'history_unlimited',
    name: '履歴無制限',
    description: '鑑定履歴の保存数を無制限に',
    price: '¥360',
  },
];

export default function SettingsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const clearHistory = useHistoryStore((s) => s.clearHistory);
  const entitlements = usePurchaseStore((s) => s.entitlements);
  const restorePurchases = usePurchaseStore((s) => s.restorePurchases);

  const handleClearHistory = () => {
    Alert.alert(
      '履歴を削除',
      'すべての鑑定履歴を削除しますか？この操作は元に戻せません。',
      [
        { text: 'キャンセル', style: 'cancel' },
        {
          text: '削除する',
          style: 'destructive',
          onPress: () => clearHistory(),
        },
      ],
    );
  };

  const handlePurchase = (packId: string) => {
    // TODO: Integrate with actual IAP provider
    Alert.alert('準備中', 'アプリ内課金は現在準備中です。');
  };

  const handleRestore = async () => {
    await restorePurchases();
    Alert.alert('復元完了', '購入の復元が完了しました。');
  };

  return (
    <CosmicBackground>
      <ScrollView
        contentContainerStyle={[
          styles.container,
          { paddingTop: insets.top + 16, paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Back */}
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.headerBack}>← ホーム</Text>
        </TouchableOpacity>

        <Text style={styles.title}>設定</Text>

        {/* App Version */}
        <GlassCard style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>アプリ情報</Text>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>バージョン</Text>
            <Text style={styles.rowValue}>{APP_VERSION}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>アプリ名</Text>
            <Text style={styles.rowValue}>TENARAI テナライ</Text>
          </View>
        </GlassCard>

        {/* Purchases */}
        <Text style={styles.sectionHeading}>追加機能</Text>
        {IAP_PACKS.map((pack) => {
          const owned = entitlements[pack.id] === true;
          return (
            <TouchableOpacity
              key={pack.id}
              activeOpacity={owned ? 1 : 0.7}
              onPress={() => !owned && handlePurchase(pack.id)}
            >
              <GlassCard
                style={styles.packCard}
                glowColor={owned ? '#4ade80' : undefined}
              >
                <View style={styles.packHeader}>
                  <Text style={styles.packName}>{pack.name}</Text>
                  {owned ? (
                    <Text style={styles.packOwned}>購入済み</Text>
                  ) : (
                    <Text style={styles.packPrice}>{pack.price}</Text>
                  )}
                </View>
                <Text style={styles.packDescription}>{pack.description}</Text>
              </GlassCard>
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity
          style={styles.restoreButton}
          onPress={handleRestore}
        >
          <Text style={styles.restoreText}>購入を復元する</Text>
        </TouchableOpacity>

        {/* History Management */}
        <Text style={styles.sectionHeading}>データ管理</Text>
        <TouchableOpacity activeOpacity={0.7} onPress={handleClearHistory}>
          <GlassCard style={styles.actionCard}>
            <Text style={styles.dangerText}>鑑定履歴をすべて削除</Text>
          </GlassCard>
        </TouchableOpacity>

        {/* Links */}
        <Text style={styles.sectionHeading}>法的情報</Text>
        <GlassCard style={styles.sectionCard}>
          <TouchableOpacity
            style={styles.linkRow}
            onPress={() =>
              Linking.openURL('https://example.com/privacy')
            }
          >
            <Text style={styles.linkText}>プライバシーポリシー</Text>
            <Text style={styles.linkArrow}>→</Text>
          </TouchableOpacity>
          <View style={styles.linkDivider} />
          <TouchableOpacity
            style={styles.linkRow}
            onPress={() =>
              Linking.openURL('https://example.com/terms')
            }
          >
            <Text style={styles.linkText}>利用規約</Text>
            <Text style={styles.linkArrow}>→</Text>
          </TouchableOpacity>
        </GlassCard>
      </ScrollView>
    </CosmicBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
  },
  headerBack: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
    marginBottom: 16,
  },
  title: {
    fontSize: 30,
    fontWeight: '300',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 28,
  },
  sectionCard: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.4)',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '300',
    color: 'rgba(255,255,255,0.7)',
    marginTop: 8,
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  rowLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
  },
  rowValue: {
    fontSize: 14,
    color: '#ffffff',
  },
  packCard: {
    marginBottom: 10,
  },
  packHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  packName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ffffff',
  },
  packPrice: {
    fontSize: 16,
    fontWeight: '500',
    color: '#a78bfa',
  },
  packOwned: {
    fontSize: 13,
    fontWeight: '500',
    color: '#4ade80',
  },
  packDescription: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.5)',
  },
  restoreButton: {
    alignItems: 'center',
    paddingVertical: 12,
    marginBottom: 8,
  },
  restoreText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
    textDecorationLine: 'underline',
  },
  actionCard: {
    marginBottom: 20,
    alignItems: 'center',
    paddingVertical: 14,
  },
  dangerText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#f87171',
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  linkText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
  },
  linkArrow: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.3)',
  },
  linkDivider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
});
