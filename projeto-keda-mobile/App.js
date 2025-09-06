import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, ActivityIndicator, View, Text, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  const [webViewKey, setWebViewKey] = useState(Date.now());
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
    setWebViewKey(Date.now());
  };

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
            key={webViewKey}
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
            injectedJavaScript={`
              (function() {
                // CSS para adaptação completa mobile
                function injectMobileCSS() {
                  const existingStyle = document.getElementById('mobile-responsive-styles');
                  if (existingStyle) {
                    existingStyle.remove();
                  }
                  
                  const style = document.createElement('style');
                  style.id = 'mobile-responsive-styles';
                  style.textContent = \`
                    /* Detectar se é mobile */
                    @media (max-width: 768px) {
                      /* SIDEBAR MOBILE */
                      .sidebar {
                        width: 100% !important;
                        height: auto !important;
                        position: relative !important;
                        left: 0 !important;
                        padding: 10px 0 !important;
                      }
                      
                      .logo-emp img {
                        width: 150px !important;
                        margin: 10px 0 !important;
                      }
                      
                      .menu {
                        display: flex !important;
                        flex-direction: row !important;
                        justify-content: space-around !important;
                        flex-wrap: wrap !important;
                        padding: 10px !important;
                      }
                      
                      .menu li {
                        width: auto !important;
                        flex: 1 !important;
                        min-width: 120px !important;
                      }
                      
                      .menu li a {
                        padding: 8px 5px !important;
                        font-size: 12px !important;
                        text-align: center !important;
                        flex-direction: column !important;
                      }
                      
                      .menu li a .icon {
                        width: 30px !important;
                        margin: 0 0 5px 0 !important;
                        font-size: 20px !important;
                      }
                      
                      /* MAIN CONTENT MOBILE */
                      .main-content {
                        margin-left: 0 !important;
                        padding: 10px !important;
                        width: 100% !important;
                        max-width: 100% !important;
                        box-sizing: border-box !important;
                      }
                      
                      /* HEADER MOBILE */
                      .header-machine {
                        padding: 15px !important;
                        margin-bottom: 15px !important;
                      }
                      
                      .header-machine h1 {
                        font-size: 1.5rem !important;
                        text-align: center !important;
                      }
                      
                      /* TABS MOBILE */
                      .tab-buttons {
                        flex-direction: column !important;
                        gap: 5px !important;
                      }
                      
                      .tab-btn {
                        padding: 12px 15px !important;
                        font-size: 14px !important;
                        text-align: center !important;
                      }
                      
                      /* CONTENT TABS MOBILE */
                      .content-tabs {
                        margin-bottom: 15px !important;
                      }
                      
                      .tab-content {
                        padding: 15px !important;
                      }
                    }
                    
                    /* FORMULÁRIOS RESPONSIVOS */
                    .admin-form input,
                    .admin-form select,
                    .admin-form textarea {
                      width: 100% !important;
                      max-width: 100% !important;
                      padding: 15px !important;
                      border: 2px solid #e2e8f0 !important;
                      border-radius: 12px !important;
                      font-size: 16px !important;
                      background: white !important;
                      transition: all 0.3s ease !important;
                      box-sizing: border-box !important;
                      margin: 0 0 15px 0 !important;
                      -webkit-appearance: none !important;
                    }
                    
                    .admin-form label {
                      display: block !important;
                      margin-bottom: 8px !important;
                      font-weight: 600 !important;
                      color: #374151 !important;
                      font-size: 16px !important;
                    }
                    
                    .admin-form button,
                    .admin-form input[type="submit"] {
                      width: 100% !important;
                      background: linear-gradient(135deg, #1f3b7a 0%, #2c5aa0 100%) !important;
                      color: white !important;
                      border: none !important;
                      border-radius: 12px !important;
                      padding: 15px 30px !important;
                      font-size: 16px !important;
                      font-weight: 600 !important;
                      cursor: pointer !important;
                      margin-top: 15px !important;
                      box-shadow: 0 4px 15px rgba(31,59,122,0.3) !important;
                      transition: all 0.3s ease !important;
                      -webkit-appearance: none !important;
                    }
                    
                    /* TABELAS RESPONSIVAS */
                    .table-container {
                      overflow-x: auto !important;
                      -webkit-overflow-scrolling: touch !important;
                      width: 100% !important;
                      max-width: 100vw !important;
                    }
                    
                    .custom-table {
                      min-width: 600px !important;
                      font-size: 12px !important;
                    }
                    
                    .custom-table th,
                    .custom-table td {
                      padding: 8px 4px !important;
                      min-width: 80px !important;
                      white-space: nowrap !important;
                    }
                    
                    .custom-table input[type="text"] {
                      width: 100% !important;
                      min-width: 60px !important;
                      padding: 6px !important;
                      font-size: 12px !important;
                      margin: 0 !important;
                    }
                    
                    /* FORM CARDS MOBILE */
                    .form-grid {
                      display: block !important;
                      width: 100% !important;
                    }
                    
                    .form-card {
                      width: 100% !important;
                      max-width: 100% !important;
                      margin-bottom: 20px !important;
                      box-sizing: border-box !important;
                      padding: 15px !important;
                    }
                    
                    .form-card h3 {
                      font-size: 16px !important;
                      margin-bottom: 15px !important;
                    }
                    
                    /* BOTÕES DE AÇÃO MOBILE */
                    .btn-action {
                      padding: 8px 12px !important;
                      font-size: 12px !important;
                      margin: 2px !important;
                      border-radius: 6px !important;
                    }
                    
                    /* SEARCH CONTAINER MOBILE */
                    .search-container {
                      margin-bottom: 15px !important;
                    }
                    
                    .search-wrapper {
                      max-width: 100% !important;
                    }
                    
                    .search-input {
                      padding: 12px 15px !important;
                      font-size: 16px !important;
                      border-radius: 12px !important;
                    }
                    
                    /* MODAL MOBILE */
                    .modal-content {
                      width: 95% !important;
                      max-width: 95% !important;
                      margin: 5% auto !important;
                      max-height: 90vh !important;
                      overflow-y: auto !important;
                    }
                    
                    /* ESPECÍFICO PARA RECEITAS */
                    #receitas-section div[style*="overflow-x:auto"] {
                      overflow-x: auto !important;
                      -webkit-overflow-scrolling: touch !important;
                      width: 100% !important;
                      max-width: 100vw !important;
                    }
                    
                    /* FORÇA APLICAÇÃO EM TODOS OS ELEMENTOS */
                    * {
                      box-sizing: border-box !important;
                    }
                    
                    input, select, textarea {
                      -webkit-appearance: none !important;
                      -moz-appearance: none !important;
                      appearance: none !important;
                    }
                    
                    /* REMOVE ZOOM NO IOS */
                    input[type="text"],
                    input[type="email"],
                    input[type="password"],
                    input[type="number"],
                    select,
                    textarea {
                      font-size: 16px !important;
                    }
                    
                    /* MOBILE ESPECÍFICO */
                    @media (max-width: 480px) {
                      .main-content {
                        padding: 5px !important;
                      }
                      
                      .form-card {
                        padding: 10px !important;
                      }
                      
                      .custom-table {
                        font-size: 10px !important;
                      }
                      
                      .custom-table th,
                      .custom-table td {
                        padding: 4px 2px !important;
                        min-width: 60px !important;
                      }
                      
                      .btn-action {
                        padding: 6px 8px !important;
                        font-size: 10px !important;
                      }
                    }
                  \`;
                  document.head.appendChild(style);
                }
                
                // Executar imediatamente
                injectMobileCSS();
                
                // Executar novamente após carregamento
                setTimeout(() => {
                  injectMobileCSS();
                }, 1000);
                
                setTimeout(() => {
                  injectMobileCSS();
                }, 3000);
                
                // Observar mudanças no DOM
                const observer = new MutationObserver(() => {
                  injectMobileCSS();
                });
                observer.observe(document.body, { childList: true, subtree: true });
                
                console.log('Mobile responsive CSS injection completed');
              })();
            `}
            showsVerticalScrollIndicator={false}
          />
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorIcon: {
    fontSize: 48,
    color: '#f44336',
    marginBottom: 10,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  errorMessage: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#1976d2',
    padding: 15,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  retryButtonText: {
    fontSize: 18,
    color: '#fff',
  },
  webview: {
    flex: 1,
  },
});
