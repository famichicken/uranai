// =============================================================================
// TENARAI - Camera Screen
// =============================================================================

import React, { useRef, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions } from 'expo-camera';

import CosmicBackground from '../src/components/CosmicBackground';
import GlassCard from '../src/components/GlassCard';
import { useAnalysisStore } from '../src/stores/analysis-store';
import { resizeImage } from '../src/utils/image';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GUIDE_SIZE = SCREEN_WIDTH * 0.8;

/** Overlay guide that shows the user where to place their hand. */
function CameraGuide() {
  return (
    <View style={guideStyles.container} pointerEvents="none">
      <View style={guideStyles.outline}>
        <Text style={guideStyles.text}>手のひらを枠内に合わせてください</Text>
        {/* Corner markers */}
        <View style={[guideStyles.corner, guideStyles.topLeft]} />
        <View style={[guideStyles.corner, guideStyles.topRight]} />
        <View style={[guideStyles.corner, guideStyles.bottomLeft]} />
        <View style={[guideStyles.corner, guideStyles.bottomRight]} />
      </View>
    </View>
  );
}

const guideStyles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  outline: {
    width: GUIDE_SIZE,
    height: GUIDE_SIZE,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: 'rgba(167,139,250,0.5)',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 16,
  },
  text: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
  },
  corner: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderColor: '#a78bfa',
  },
  topLeft: {
    top: -1,
    left: -1,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderTopLeftRadius: 12,
  },
  topRight: {
    top: -1,
    right: -1,
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderTopRightRadius: 12,
  },
  bottomLeft: {
    bottom: -1,
    left: -1,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderBottomLeftRadius: 12,
  },
  bottomRight: {
    bottom: -1,
    right: -1,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderBottomRightRadius: 12,
  },
});

export default function CameraScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();

  const hand = useAnalysisStore((s) => s.hand);
  const setHand = useAnalysisStore((s) => s.setHand);
  const setPalmImage = useAnalysisStore((s) => s.setPalmImage);

  const [capturedUri, setCapturedUri] = useState<string | null>(null);
  const [capturing, setCapturing] = useState(false);

  // --- Permission states ---
  if (!permission) {
    return (
      <CosmicBackground>
        <View style={styles.centered}>
          <Text style={styles.bodyText}>カメラの準備中...</Text>
        </View>
      </CosmicBackground>
    );
  }

  if (!permission.granted) {
    return (
      <CosmicBackground>
        <View style={[styles.centered, { paddingTop: insets.top }]}>
          <Text style={styles.headingText}>カメラの許可が必要です</Text>
          <Text style={styles.bodyText}>
            手相を鑑定するためにカメラへのアクセスを許可してください。
          </Text>
          <TouchableOpacity
            style={styles.permissionButton}
            onPress={requestPermission}
          >
            <Text style={styles.permissionButtonText}>許可する</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.backLink}
            onPress={() => router.back()}
          >
            <Text style={styles.backLinkText}>← 戻る</Text>
          </TouchableOpacity>
        </View>
      </CosmicBackground>
    );
  }

  // --- Capture handler ---
  const handleCapture = async () => {
    if (!cameraRef.current || capturing) return;
    setCapturing(true);
    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 0.9,
      });
      if (photo?.uri) {
        setCapturedUri(photo.uri);
      }
    } catch {
      // Capture failed silently; user can retry
    } finally {
      setCapturing(false);
    }
  };

  // --- Confirm handler ---
  const handleConfirm = async () => {
    if (!capturedUri) return;
    try {
      const resizedUri = await resizeImage(capturedUri);
      setPalmImage(resizedUri);
      router.push('/analyzing');
    } catch {
      // Fallback: use original image
      setPalmImage(capturedUri);
      router.push('/analyzing');
    }
  };

  const handleRetake = () => {
    setCapturedUri(null);
  };

  // --- Preview mode (after capture) ---
  if (capturedUri) {
    return (
      <CosmicBackground>
        <View style={[styles.fullScreen, { paddingTop: insets.top }]}>
          <Image
            source={{ uri: capturedUri }}
            style={styles.preview}
            resizeMode="contain"
          />
          <View
            style={[styles.previewActions, { paddingBottom: insets.bottom + 16 }]}
          >
            <TouchableOpacity onPress={handleRetake}>
              <GlassCard style={styles.previewButton}>
                <Text style={styles.previewButtonText}>撮り直す</Text>
              </GlassCard>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleConfirm}>
              <GlassCard
                style={[styles.previewButton, styles.confirmButton]}
                glowColor="#a78bfa"
              >
                <Text style={styles.confirmButtonText}>鑑定する</Text>
              </GlassCard>
            </TouchableOpacity>
          </View>
        </View>
      </CosmicBackground>
    );
  }

  // --- Camera mode ---
  return (
    <View style={styles.fullScreen}>
      <CameraView ref={cameraRef} style={styles.camera} facing="back">
        <CameraGuide />

        {/* Hand toggle at top */}
        <View style={[styles.handToggle, { top: insets.top + 12 }]}>
          <TouchableOpacity
            style={[
              styles.handOption,
              hand === 'left' && styles.handOptionActive,
            ]}
            onPress={() => setHand('left')}
          >
            <Text
              style={[
                styles.handOptionText,
                hand === 'left' && styles.handOptionTextActive,
              ]}
            >
              左手
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.handOption,
              hand === 'right' && styles.handOptionActive,
            ]}
            onPress={() => setHand('right')}
          >
            <Text
              style={[
                styles.handOptionText,
                hand === 'right' && styles.handOptionTextActive,
              ]}
            >
              右手
            </Text>
          </TouchableOpacity>
        </View>

        {/* Back button */}
        <TouchableOpacity
          style={[styles.backButton, { top: insets.top + 12 }]}
          onPress={() => router.back()}
        >
          <Text style={styles.backButtonText}>✕</Text>
        </TouchableOpacity>

        {/* Capture button */}
        <View
          style={[styles.captureRow, { bottom: insets.bottom + 32 }]}
        >
          <TouchableOpacity
            style={styles.captureButton}
            onPress={handleCapture}
            activeOpacity={0.7}
            disabled={capturing}
          >
            <View style={styles.captureInner} />
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    backgroundColor: '#080810',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  headingText: {
    fontSize: 22,
    fontWeight: '300',
    color: '#ffffff',
    marginBottom: 12,
    textAlign: 'center',
  },
  bodyText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  permissionButton: {
    backgroundColor: '#a78bfa',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 24,
    marginBottom: 16,
  },
  permissionButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ffffff',
  },
  backLink: {
    paddingVertical: 8,
  },
  backLinkText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
  },
  camera: {
    flex: 1,
  },
  handToggle: {
    position: 'absolute',
    alignSelf: 'center',
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 20,
    padding: 3,
  },
  handOption: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 17,
  },
  handOptionActive: {
    backgroundColor: 'rgba(167,139,250,0.4)',
  },
  handOptionText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
    fontWeight: '500',
  },
  handOptionTextActive: {
    color: '#ffffff',
  },
  backButton: {
    position: 'absolute',
    left: 16,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 18,
    color: '#ffffff',
  },
  captureRow: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  captureButton: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 4,
    borderColor: '#ffffff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#ffffff',
  },
  preview: {
    flex: 1,
  },
  previewActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    paddingTop: 16,
    paddingHorizontal: 24,
  },
  previewButton: {
    paddingHorizontal: 28,
    paddingVertical: 14,
    alignItems: 'center',
  },
  previewButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: 'rgba(255,255,255,0.7)',
  },
  confirmButton: {
    backgroundColor: 'rgba(167,139,250,0.2)',
  },
  confirmButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#a78bfa',
  },
});
