import React, { useState } from 'react';

export default function SupermarketSystem() {
  const [products, setProducts] = useState([
    { id: 1, code: 'PROD001', name: 'Leche Integral', price: 2500 },
    { id: 2, code: 'PROD002', name: 'Pan Blanco', price: 1200 },
    { id: 3, code: 'PROD003', name: 'Queso Fresco', price: 4800 },
  ]);
  
  const [searchCode, setSearchCode] = useState('');
  const [formData, setFormData] = useState({ code: '', name: '', price: '' });
  const [editingId, setEditingId] = useState(null);
  const [notification, setNotification] = useState('');
  const [notificationType, setNotificationType] = useState('');

  const showNotification = (message, type = 'success') => {
    setNotification(message);
    setNotificationType(type);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    
    if (!formData.code.trim() || !formData.name.trim() || !formData.price) {
      showNotification('Por favor, completa todos los campos', 'error');
      return;
    }

    const codeExists = products.some(p => p.code.toUpperCase() === formData.code.toUpperCase() && p.id !== editingId);
    if (codeExists) {
      showNotification('⚠️ El código del producto ya existe', 'error');
      return;
    }

    const price = parseFloat(formData.price);
    if (isNaN(price) || price <= 0) {
      showNotification('El precio debe ser un número válido mayor a 0', 'error');
      return;
    }

    if (editingId) {
      setProducts(products.map(p => 
        p.id === editingId 
          ? { ...p, code: formData.code.toUpperCase(), name: formData.name, price }
          : p
      ));
      showNotification('✓ Producto actualizado correctamente', 'success');
      setEditingId(null);
    } else {
      const newProduct = {
        id: Math.max(...products.map(p => p.id), 0) + 1,
        code: formData.code.toUpperCase(),
        name: formData.name,
        price
      };
      setProducts([...products, newProduct]);
      showNotification('✓ Producto agregado correctamente', 'success');
    }

    setFormData({ code: '', name: '', price: '' });
  };

  const handleEdit = (product) => {
    setFormData({ code: product.code, name: product.name, price: product.price });
    setEditingId(product.id);
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      const productName = products.find(p => p.id === id)?.name;
      setProducts(products.filter(p => p.id !== id));
      showNotification(`✓ ${productName} eliminado correctamente`, 'success');
    }
  };

  const handleCancel = () => {
    setFormData({ code: '', name: '', price: '' });
    setEditingId(null);
  };

  const filteredProducts = products.filter(p =>
    p.code.toUpperCase().includes(searchCode.toUpperCase())
  );

  return (
    <div style={styles.container}>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        
        input, select, button, textarea {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        button {
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 16px rgba(123, 63, 242, 0.25);
        }
        
        button:active {
          transform: translateY(0);
        }
        
        input[type="text"], input[type="number"] {
          transition: all 0.3s ease;
        }
        
        input[type="text"]:focus, input[type="number"]:focus {
          box-shadow: 0 0 0 3px rgba(123, 63, 242, 0.2);
        }

        @media (max-width: 768px) {
          body { font-size: 14px; }
        }
      `}</style>

      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.logoSection}>
            <div style={styles.logoIcon}>🛒</div>
            <div>
              <h1 style={styles.title}>SuperMarket Pro</h1>
              <p style={styles.subtitle}>Sistema de Gestión de Productos</p>
            </div>
          </div>
          <div style={styles.stats}>
            <div style={styles.statCard}>
              <span style={styles.statNumber}>{products.length}</span>
              <span style={styles.statLabel}>Productos</span>
            </div>
          </div>
        </div>
      </header>

      {/* Notification */}
      {notification && (
        <div style={{
          ...styles.notification,
          backgroundColor: notificationType === 'success' ? '#D4EDDA' : '#F8D7DA',
          borderColor: notificationType === 'success' ? '#9FCAA4' : '#E6A8A3',
          color: notificationType === 'success' ? '#0A5C2C' : '#842029'
        }}>
          {notification}
        </div>
      )}

      <main style={styles.main}>
        {/* Search Section */}
        <section style={styles.searchSection}>
          <div style={styles.searchContainer}>
            <span style={styles.searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="Buscar por código de producto..."
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              style={styles.searchInput}
            />
          </div>
          {searchCode && (
            <p style={styles.searchResults}>
              Se encontraron {filteredProducts.length} producto(s)
            </p>
          )}
        </section>

        <div style={styles.contentWrapper}>
          {/* Form Section */}
          <section style={styles.formSection}>
            <h2 style={styles.sectionTitle}>
              {editingId ? '✏️ Editar Producto' : '➕ Agregar Nuevo Producto'}
            </h2>
            <form onSubmit={handleAddProduct} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Código del Producto</label>
                <input
                  type="text"
                  placeholder="Ej: PROD001"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  style={styles.input}
                  maxLength="20"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Nombre del Producto</label>
                <input
                  type="text"
                  placeholder="Ej: Leche Integral"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={styles.input}
                  maxLength="50"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Precio (₡)</label>
                <input
                  type="number"
                  placeholder="Ej: 2500"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  style={styles.input}
                  step="0.01"
                  min="0"
                />
              </div>

              <div style={styles.formButtons}>
                <button type="submit" style={styles.submitButton}>
                  {editingId ? 'Actualizar Producto' : 'Agregar Producto'}
                </button>
                {editingId && (
                  <button type="button" onClick={handleCancel} style={styles.cancelButton}>
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </section>

          {/* Products Section */}
          <section style={styles.productsSection}>
            <h2 style={styles.sectionTitle}>
              📦 Inventario de Productos ({filteredProducts.length})
            </h2>
            
            {filteredProducts.length === 0 ? (
              <div style={styles.emptyState}>
                <p style={styles.emptyStateText}>
                  {searchCode ? '❌ No se encontraron productos con ese código' : '📭 No hay productos registrados'}
                </p>
              </div>
            ) : (
              <div style={styles.productsGrid}>
                {filteredProducts.map((product) => (
                  <div key={product.id} style={styles.productCard}>
                    <div style={styles.productHeader}>
                      <span style={styles.productCode}>{product.code}</span>
                      <span style={styles.productBadge}>{product.id}</span>
                    </div>
                    
                    <div style={styles.productBody}>
                      <h3 style={styles.productName}>{product.name}</h3>
                      <div style={styles.productPrice}>
                        <span style={styles.priceLabel}>Precio:</span>
                        <span style={styles.priceValue}>₡{product.price.toLocaleString('es-CR')}</span>
                      </div>
                    </div>

                    <div style={styles.productActions}>
                      <button
                        onClick={() => handleEdit(product)}
                        style={styles.editButton}
                        title="Editar producto"
                      >
                        ✏️ Editar
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        style={styles.deleteButton}
                        title="Eliminar producto"
                      >
                        🗑️ Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <p style={styles.footerText}>
          © 2024 SuperMarket Pro - Sistema Profesional de Gestión de Productos
        </p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#FAFAF8',
    display: 'flex',
    flexDirection: 'column',
  },

  // Header
  header: {
    background: 'linear-gradient(135deg, #E6D9F0 0%, #D6C0E8 100%)',
    borderBottom: '3px solid #7B3FF2',
    padding: '2rem',
    boxShadow: '0 4px 12px rgba(123, 63, 242, 0.15)',
  },

  headerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '2rem',
  },

  logoSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
  },

  logoIcon: {
    fontSize: '3rem',
    lineHeight: 1,
  },

  title: {
    margin: 0,
    fontSize: '2rem',
    color: '#5C2E99',
    fontWeight: '700',
    letterSpacing: '-0.5px',
  },

  subtitle: {
    margin: '0.25rem 0 0 0',
    fontSize: '0.95rem',
    color: '#7B3FF2',
    fontWeight: '500',
  },

  stats: {
    display: 'flex',
    gap: '1rem',
  },

  statCard: {
    background: 'rgba(255, 255, 255, 0.9)',
    padding: '0.75rem 1.5rem',
    borderRadius: '10px',
    textAlign: 'center',
    boxShadow: '0 2px 8px rgba(123, 63, 242, 0.1)',
    minWidth: '120px',
  },

  statNumber: {
    display: 'block',
    fontSize: '1.75rem',
    fontWeight: '700',
    color: '#7B3FF2',
  },

  statLabel: {
    display: 'block',
    fontSize: '0.85rem',
    color: '#9B7BC4',
    marginTop: '0.25rem',
  },

  // Notification
  notification: {
    position: 'fixed',
    top: '2rem',
    right: '2rem',
    padding: '1rem 1.5rem',
    borderRadius: '8px',
    border: '2px solid',
    fontSize: '0.95rem',
    fontWeight: '500',
    zIndex: 1000,
    animation: 'slideIn 0.3s ease',
    maxWidth: '400px',
  },

  // Main
  main: {
    flex: 1,
    maxWidth: '1200px',
    margin: '2rem auto',
    width: '100%',
    padding: '0 1rem',
  },

  contentWrapper: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '2rem',
  },

  // Search Section
  searchSection: {
    gridColumn: '1 / -1',
    marginBottom: '1rem',
  },

  searchContainer: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },

  searchIcon: {
    position: 'absolute',
    left: '1rem',
    fontSize: '1.2rem',
    pointerEvents: 'none',
  },

  searchInput: {
    width: '100%',
    padding: '1rem 1rem 1rem 3rem',
    fontSize: '1rem',
    border: '2px solid #D6C0E8',
    borderRadius: '12px',
    backgroundColor: '#FFFFFF',
    color: '#333',
    outline: 'none',
    transition: 'all 0.3s ease',
  },

  searchResults: {
    marginTop: '0.5rem',
    fontSize: '0.9rem',
    color: '#7B3FF2',
    fontWeight: '500',
  },

  // Form Section
  formSection: {
    background: '#FFFFFF',
    padding: '1.75rem',
    borderRadius: '12px',
    border: '2px solid #E6D9F0',
    boxShadow: '0 2px 8px rgba(123, 63, 242, 0.08)',
  },

  sectionTitle: {
    margin: '0 0 1.5rem 0',
    fontSize: '1.3rem',
    color: '#5C2E99',
    fontWeight: '600',
    borderBottom: '3px solid #D6C0E8',
    paddingBottom: '0.75rem',
  },

  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },

  formGroup: {
    display: 'flex',
    flexDirection: 'column',
  },

  label: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: '#5C2E99',
    marginBottom: '0.5rem',
  },

  input: {
    padding: '0.85rem 1rem',
    fontSize: '1rem',
    border: '2px solid #D6C0E8',
    borderRadius: '8px',
    backgroundColor: '#FAFAF8',
    color: '#333',
    outline: 'none',
    transition: 'all 0.3s ease',
  },

  formButtons: {
    display: 'flex',
    gap: '1rem',
    marginTop: '0.5rem',
  },

  submitButton: {
    flex: 1,
    padding: '0.9rem 1.5rem',
    fontSize: '1rem',
    fontWeight: '600',
    color: '#FFFFFF',
    backgroundColor: '#7B3FF2',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  },

  cancelButton: {
    flex: 1,
    padding: '0.9rem 1.5rem',
    fontSize: '1rem',
    fontWeight: '600',
    color: '#7B3FF2',
    backgroundColor: '#FFFFFF',
    border: '2px solid #7B3FF2',
    borderRadius: '8px',
    cursor: 'pointer',
  },

  // Products Section
  productsSection: {
    gridColumn: '1 / -1',
    background: '#FFFFFF',
    padding: '1.75rem',
    borderRadius: '12px',
    border: '2px solid #E6D9F0',
    boxShadow: '0 2px 8px rgba(123, 63, 242, 0.08)',
  },

  productsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '1.5rem',
  },

  productCard: {
    background: 'linear-gradient(135deg, #FAFAF8 0%, #F0E8F8 100%)',
    border: '2px solid #D6C0E8',
    borderRadius: '12px',
    padding: '1.5rem',
    transition: 'all 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
  },

  productHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
  },

  productCode: {
    backgroundColor: '#E6D9F0',
    color: '#5C2E99',
    padding: '0.4rem 0.8rem',
    borderRadius: '6px',
    fontSize: '0.85rem',
    fontWeight: '700',
    letterSpacing: '0.5px',
  },

  productBadge: {
    backgroundColor: '#7B3FF2',
    color: '#FFFFFF',
    padding: '0.3rem 0.6rem',
    borderRadius: '4px',
    fontSize: '0.8rem',
    fontWeight: '600',
  },

  productBody: {
    flex: 1,
    marginBottom: '1rem',
  },

  productName: {
    margin: '0 0 0.75rem 0',
    fontSize: '1.1rem',
    color: '#333',
    fontWeight: '600',
    lineHeight: '1.4',
  },

  productPrice: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.75rem',
    backgroundColor: 'rgba(123, 63, 242, 0.1)',
    borderRadius: '8px',
  },

  priceLabel: {
    color: '#7B3FF2',
    fontWeight: '600',
    fontSize: '0.9rem',
  },

  priceValue: {
    color: '#5C2E99',
    fontWeight: '700',
    fontSize: '1.2rem',
  },

  productActions: {
    display: 'flex',
    gap: '0.75rem',
  },

  editButton: {
    flex: 1,
    padding: '0.75rem 1rem',
    fontSize: '0.9rem',
    fontWeight: '600',
    color: '#FFFFFF',
    backgroundColor: '#7B3FF2',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
  },

  deleteButton: {
    flex: 1,
    padding: '0.75rem 1rem',
    fontSize: '0.9rem',
    fontWeight: '600',
    color: '#C4364B',
    backgroundColor: '#FDE7E9',
    border: '2px solid #C4364B',
    borderRadius: '8px',
    cursor: 'pointer',
  },

  emptyState: {
    textAlign: 'center',
    padding: '3rem 1rem',
    color: '#9B7BC4',
  },

  emptyStateText: {
    fontSize: '1.1rem',
    fontWeight: '500',
  },

  // Footer
  footer: {
    background: '#5C2E99',
    color: '#FFFFFF',
    textAlign: 'center',
    padding: '1.5rem',
    marginTop: 'auto',
  },

  footerText: {
    margin: 0,
    fontSize: '0.95rem',
    opacity: 0.9,
  },

  '@media (max-width: 768px)': {
    header: {
      padding: '1.5rem 1rem',
    },
    title: {
      fontSize: '1.5rem',
    },
    main: {
      margin: '1rem auto',
    },
    contentWrapper: {
      gridTemplateColumns: '1fr',
    },
    productsGrid: {
      gridTemplateColumns: '1fr',
    },
  },
};
