import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, ActivityIndicator, View, Text, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const handleLoad = () => setLoading(false);
  const handleError = () => {
    setLoading(false);
    setError(true);
  };

  const retryLoad = () => {
    setError(false);
    setLoading(true);
  };

  // Para web, usar interface melhorada
  if (Platform.OS === 'web') {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#1976d2" />
        <View style={styles.centered}>
          <Text style={styles.title}>🏭 Keda Industrial</Text>
          <Text style={styles.subtitle}>Sistema de Gestão Industrial</Text>
          <Text style={styles.webNote}>Para melhor experiência, use o app mobile</Text>
          <TouchableOpacity 
            style={styles.primaryButton} 
            onPress={() => window.open('https://web-production-7c77.up.railway.app', '_blank')}
          >
            <Text style={styles.buttonText}>🌐 Abrir Aplicação Web</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1976d2" />
      

      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorIcon}>⚠️</Text>
          <Text style={styles.errorTitle}>Erro de Conexão</Text>
          <Text style={styles.errorMessage}>
            Não foi possível carregar a aplicação. Verifique sua conexão com a internet e tente novamente.
          </Text>
          <TouchableOpacity style={styles.retryButton} onPress={retryLoad}>
            <Text style={styles.retryButtonText}>🔄 Tentar Novamente</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <WebView
            source={{ uri: 'https://web-production-7c77.up.railway.app' }}
            style={styles.webview}
            onLoad={handleLoad}
            onError={handleError}
            startInLoadingState={true}
            allowsBackForwardNavigationGestures={true}
            scalesPageToFit={false}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            injectedJavaScript={`
              (function() {
                // Detectar se é tablet baseado no tamanho da tela
                const isTablet = window.innerWidth >= 768;
                const isLandscape = window.innerWidth > window.innerHeight;
                
                // Adicionar CSS responsivo dinamicamente
                const style = document.createElement('style');
                
                if (isTablet && isLandscape) {
                  // Layout desktop para tablets em modo horizontal
                  style.innerHTML = \`
                    /* Manter layout original desktop para tablets horizontais */
                    .sidebar {
                      width: 320px !important;
                      height: 100vh !important;
                      position: fixed !important;
                      left: 0 !important;
                      top: 0 !important;
                      flex-direction: column !important;
                      background-color: #1f3b7a !important;
                      display: flex !important;
                      align-items: center !important;
                    }
                    
                    .logo-emp img {
                      width: 200px !important;
                      height: auto !important;
                      margin-top: -50px !important;
                      margin-bottom: -50px !important;
                    }
                    
                    .menu {
                      list-style: none !important;
                      padding: 0 !important;
                      margin: 0 !important;
                      width: 100% !important;
                      flex-direction: column !important;
                    }
                    
                    .menu li {
                      width: 100% !important;
                    }
                    
                    .menu li a {
                      display: flex !important;
                      align-items: center !important;
                      padding: 15px 25px !important;
                      color: white !important;
                      font-weight: bold !important;
                      font-size: 17px !important;
                      text-decoration: none !important;
                      transition: background 0.3s !important;
                      flex-direction: row !important;
                    }
                    
                    .menu li a:hover {
                      background-color: rgba(255, 255, 255, 0.1) !important;
                    }
                    
                    .menu li a .icon {
                      width: 60px !important;
                      height: auto !important;
                      margin-right: 15px !important;
                    }
                    
                    .main-content {
                      margin-left: 350px !important;
                      padding: 40px !important;
                      min-height: 100vh !important;
                      width: calc(100% - 350px) !important;
                    }
                    
                    /* Tabelas com tamanho normal */
                    table {
                      font-size: 14px !important;
                      width: 100% !important;
                    }
                    
                    table th,
                    table td {
                      padding: 12px 8px !important;
                    }
                    
                    /* Formulários tamanho normal */
                    .admin-form input,
                    .admin-form select,
                    .admin-form textarea,
                    input[type="text"],
                    input[type="email"],
                    input[type="password"],
                    input[type="file"],
                    select,
                    textarea {
                      font-size: 14px !important;
                      padding: 12px 16px !important;
                    }
                    
                    /* Botões tamanho normal */
                    .btn {
                      padding: 12px 20px !important;
                      font-size: 14px !important;
                      margin: 5px !important;
                    }
                    
                    .header-machine h1 {
                      font-size: 2.2rem !important;
                    }
                    
                    .nav-tabs .nav-link {
                      font-size: 14px !important;
                      padding: 12px 20px !important;
                    }
                  \`;
                } else {
                  // Layout mobile para telefones e tablets em modo vertical
                  style.innerHTML = \`
                    /* Reset para mobile */
                    * {
                      box-sizing: border-box;
                    }
                    
                    /* Layout mobile responsivo */
                    .sidebar {
                      width: 100% !important;
                      height: auto !important;
                      position: static !important;
                      flex-direction: column !important;
                      padding: 10px !important;
                      min-height: auto !important;
                    }
                    
                    .logo-emp {
                      text-align: center !important;
                      margin: 10px 0 !important;
                    }
                    
                    .logo-emp img {
                      width: 120px !important;
                      height: auto !important;
                      max-width: 120px !important;
                      margin: 0 !important;
                    }
                    
                    .menu {
                      display: flex !important;
                      flex-direction: row !important;
                      justify-content: space-around !important;
                      flex-wrap: wrap !important;
                      padding: 0 !important;
                      margin: 0 !important;
                    }
                    
                    .menu li {
                      flex: 1 !important;
                      min-width: 100px !important;
                      margin: 5px !important;
                    }
                    
                    .menu li a {
                      display: flex !important;
                      flex-direction: column !important;
                      align-items: center !important;
                      padding: 10px 5px !important;
                      font-size: 12px !important;
                      text-align: center !important;
                      border-radius: 8px !important;
                    }
                    
                    .menu li a .icon {
                      width: 30px !important;
                      height: 30px !important;
                      margin: 0 0 5px 0 !important;
                    }
                    
                    .main-content {
                      margin-left: 0 !important;
                      padding: 10px !important;
                      width: 100% !important;
                    }
                    
                    /* Tabelas responsivas */
                    .table-responsive {
                      overflow-x: auto !important;
                      -webkit-overflow-scrolling: touch !important;
                    }
                    
                    table {
                      min-width: 600px !important;
                      font-size: 12px !important;
                    }
                    
                    table th,
                    table td {
                      padding: 8px 4px !important;
                      white-space: nowrap !important;
                    }
                    
                    /* Formulários mobile */
                    .admin-form input,
                    .admin-form select,
                    .admin-form textarea,
                    input[type="text"],
                    input[type="email"],
                    input[type="password"],
                    input[type="file"],
                    select,
                    textarea {
                      width: 100% !important;
                      font-size: 16px !important;
                      padding: 12px !important;
                      margin-bottom: 10px !important;
                      border-radius: 8px !important;
                    }
                    
                    /* Botões mobile */
                    .btn {
                      padding: 10px 15px !important;
                      font-size: 14px !important;
                      margin: 3px !important;
                      border-radius: 6px !important;
                      min-width: 80px !important;
                    }
                    
                    .header-machine {
                      padding: 15px !important;
                      margin-bottom: 15px !important;
                      border-radius: 8px !important;
                    }
                    
                    .header-machine h1 {
                      font-size: 1.4rem !important;
                      margin: 0 !important;
                    }
                    
                    .nav-tabs {
                      flex-wrap: wrap !important;
                      border-bottom: 1px solid #dee2e6 !important;
                    }
                    
                    .nav-tabs .nav-link {
                      font-size: 13px !important;
                      padding: 8px 12px !important;
                      margin: 2px !important;
                      border-radius: 6px !important;
                    }
                    
                    .content-tabs {
                      padding: 15px !important;
                      margin: 10px 0 !important;
                      border-radius: 8px !important;
                    }
                    
                    .modal-dialog {
                      margin: 10px !important;
                      max-width: calc(100vw - 20px) !important;
                    }
                    
                    .modal-content {
                      border-radius: 8px !important;
                    }
                    
                    .card {
                      margin-bottom: 15px !important;
                      border-radius: 8px !important;
                    }
                    
                    .card-body {
                      padding: 15px !important;
                    }
                  \`;
                }
                
                document.head.appendChild(style);
                
                // Forçar reflow
                document.body.style.display = 'none';
                document.body.offsetHeight;
                document.body.style.display = '';
                
                // Listener para mudanças de orientação
                window.addEventListener('orientationchange', function() {
                  setTimeout(function() {
                    location.reload();
                  }, 500);
                });
              })();
              true;
            `}
          />
          {loading && (
            <View style={styles.loadingOverlay}>
              <ActivityIndicator size="large" color="#1976d2" />
              <Text style={styles.loadingText}>Carregando Keda Industrial...</Text>
              <Text style={styles.loadingSubtext}>Aguarde um momento</Text>
            </View>
          )}
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  
  // Header melhorado
  header: {
    backgroundColor: '#1976d2',
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#e3f2fd',
  },

  // WebView
  webview: {
    flex: 1,
    backgroundColor: '#fff',
  },

  // Loading melhorado
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.95)',
  },
  loadingText: {
    marginTop: 15,
    fontSize: 16,
    color: '#1976d2',
    fontWeight: '600',
  },
  loadingSubtext: {
    marginTop: 5,
    fontSize: 14,
    color: '#666',
  },

  // Tela de erro melhorada
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#f5f5f5',
  },
  errorIcon: {
    fontSize: 64,
    marginBottom: 20,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#d32f2f',
    marginBottom: 10,
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    lineHeight: 22,
  },
  retryButton: {
    backgroundColor: '#1976d2',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  // Web Platform
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
    textAlign: 'center',
  },
  webNote: {
    fontSize: 14,
    color: '#999',
    marginBottom: 30,
    textAlign: 'center',
  },
  primaryButton: {
    backgroundColor: '#1976d2',
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});