import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  Alert,
  BackHandler,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SplashScreen from 'react-native-splash-screen';
import WebView from 'react-native-webview';

// 컴포넌트 JS 자리
const App = () => {
  const webView = 'https://bab-mu.vercel.app/member';
  // Back키 처리

  // back키 처리
  useEffect(() => {
    const backAction = () => {
      Alert.alert('앱 종료', '앱을 종료하시겠습니까?', [
        { text: '취소', onPress: () => null, style: 'cancel' },
        { text: '종료', onPress: () => BackHandler.exitApp() },
      ]);
      return true; // 기본 뒤로가기 방지
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction,
    );

    // 컴포넌트 클린업 함수
    return () => backHandler.remove(); // 앱 종료시 리스너 정리
  }, []);

  return (
    <SafeAreaView style={style.container}>
      <WebView
        style={style.webview}
        // 웹뷰에 보여줄 URL 주소
        source={{ uri: webView }}
        // 웹뷰가 로딩중인 인디케이터 표시
        startInLoadingState={true}
        renderLoading={() => (
          <View style={style.loadingContainer}>
            {/* 로딩 스피너 컴포넌트 : 내장되어있음. */}
            <ActivityIndicator size={'large'} color={'#c7c7ff'} />
          </View>
        )}
        // SplashScreen 적용하기
        onLoadEnd={() => {
          console.log('로딩완료');
          setTimeout(() => {
            SplashScreen.hide();
          }, 1000);
        }}
      />
    </SafeAreaView>
  );
};

// 컴포넌트 CSS 오브젝트 자리
const style = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  divArea: {
    flex: 1,
  },
  // 웹뷰영역
  webview: {
    flex: 1,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
});
export default App;
