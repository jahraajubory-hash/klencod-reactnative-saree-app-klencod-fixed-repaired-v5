import React from 'react';
import {StatusBar, BackHandler, Platform} from 'react-native';
import {WebView} from 'react-native-webview';
export default function App(){
 const web=React.useRef(null);
 React.useEffect(()=>{const sub=BackHandler.addEventListener('hardwareBackPress',()=>{web.current?.goBack();return true;});return()=>sub.remove()},[]);
 return <>
  <StatusBar backgroundColor="#ff7a00" barStyle="light-content" />
  <WebView ref={web} source={{uri:'file:///android_asset/index.html'}} originWhitelist={['*']} javaScriptEnabled domStorageEnabled sharedCookiesEnabled allowFileAccess allowFileAccessFromFileURLs allowUniversalAccessFromFileURLs geolocationEnabled setSupportMultipleWindows={false} mixedContentMode="always" javaScriptCanOpenWindowsAutomatically cacheEnabled style={{flex:1}} />
 </>;
}