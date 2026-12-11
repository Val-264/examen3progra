import { useEffect, useState } from 'react';
import { getCategories } from '../services/category.service';
import type { Category } from '../types';
import { Button } from '../../../components/atoms/Button';

export const CategoriesContainer = ({ limit = 5 }: { limit?: number }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [page] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadCategories = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await getCategories(page, limit);
        if (!active) return;

        const list = Array.isArray(res?.data) ? res.data : [];
        const computedTotalPages =
          typeof res?.count === 'number'
            ? (res.count === 0 ? 0 : Math.ceil(res.count / limit))
            : 0;

        setCategories(list);
        setTotalPages(computedTotalPages);
      } catch {
        if (!active) return;

        setError('Categories coud not be loaded');
        setCategories([]);
        setTotalPages(0);
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void loadCategories();

    return () => {
      active = false;
    };
  }, [page, limit]);

  return (
    <section>
      <h2>Categorías</h2>

      {loading && <p>Cargando categorías...</p>}

      {!loading && error && <p>{error}</p>}

      {!loading && !error && (!Array.isArray(categories) || categories.length === 0) && (
        <p>No hay categorías disponibles</p>
      )}

      {!loading && !error && Array.isArray(categories) && categories.length > 0 && (
        <>
          <div style={{ display: 'flex', flexDirection: 'row', gap: '1rem', overflowX: 'auto' }}>
            {categories.map((category) => (
              <div key={category.id}>
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '1rem', display: 'flex', gap: '10rem', alignItems: 'center' }}>
            <Button>
              Anterior
            </Button>

            <span>
              Página {page} de {Math.max(totalPages, 1)}
            </span>

            <Button>
              Siguiente
            </Button>
          </div>
        </>
      )}
    </section>
  );
};