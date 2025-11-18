import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import WebView from 'react-native-webview';

// 컴포넌트 JS 자리
const App = () => {
  const webView = 'https://bab-mu.vercel.app/member';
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
