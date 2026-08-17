'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CubeIcon,
  ShoppingCartIcon,
  ArrowTrendingUpIcon,
  CurrencyDollarIcon,
  ArrowRightIcon } from '@heroicons/react/24/outline';
import { formatPrice } from '@/lib/constants';

export default function VendeurDashboard() {
  const [stats, setStats] = useState({
    today: 0,
    week: 0,
    month: 0,
    year: 0,
    ordersCount: 0,
    productsCount: 0,
    topProducts: [] as { name: string; salesCount: number; revenue: number }[],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [ordersRes, productsRes] = await Promise.all([
          fetch('/api/commandes?vendeur=true'),
          fetch('/api/produits?vendeur=true'),
        ]);

        const ordersData = await ordersRes.json();
        const productsData = await productsRes.json();

        const orders = ordersData.commandes || [];
        const products = productsData.produits || [];

        // Calculer le CA par période (commandes Livrée uniquement)
        const now = new Date();
        const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
        const startOfWeek = new Date(now);
        startOfWeek.setDate(now.getDate() - now.getDay());
        startOfWeek.setHours(0, 0, 0, 0);
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
        const startOfYear = new Date(now.getFullYear(), 0, 1);

        const deliveredOrders = orders.filter((o: { status: string }) => o.status === 'LIVREE');

        const today = deliveredOrders
          .filter((o: { createdAt: string }) => new Date(o.createdAt) >= startOfDay)
          .reduce((sum: number, o: { total: number }) => sum + o.total, 0);

        const week = deliveredOrders
          .filter((o: { createdAt: string }) => new Date(o.createdAt) >= startOfWeek)
          .reduce((sum: number, o: { total: number }) => sum + o.total, 0);

        const month = deliveredOrders
          .filter((o: { createdAt: string }) => new Date(o.createdAt) >= startOfMonth)
          .reduce((sum: number, o: { total: number }) => sum + o.total, 0);

        const year = deliveredOrders
          .filter((o: { createdAt: string }) => new Date(o.createdAt) >= startOfYear)
          .reduce((sum: number, o: { total: number }) => sum + o.total, 0);

        // Top 5 produits
        const topProducts = products
          .sort((a: { salesCount: number }, b: { salesCount: number }) => b.salesCount - a.salesCount)
          .slice(0, 5)
          .map((p: { name: string; salesCount: number; unitPrices: { price: number }[] }) => ({
            name: p.name,
            salesCount: p.salesCount,
            revenue: p.salesCount * (p.unitPrices?.[0]?.price || 0),
          }));

        setStats({
          today,
          week,
          month,
          year,
          ordersCount: orders.length,
          productsCount: products.length,
          topProducts,
        });
      } catch (err) {
        console.error('Erreur chargement stats:', err);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) {
    return (
      <div >
        <div  />
      </div>
    );
  }

  const cards = [
    {
      label: 'Aujourd\'hui',
      value: formatPrice(stats.today),
      icon: CurrencyDollarIcon,
      color: 'text-primary',
      bg: 'bg-primary-soft',
    },
    { label: 'Cette semaine', value: formatPrice(stats.week), icon: ArrowTrendingUpIcon, color: 'text-primary', bg: 'bg-primary-soft' },
    { label: 'Ce mois', value: formatPrice(stats.month), icon: CurrencyDollarIcon, color: 'text-primary', bg: 'bg-primary-soft' },
    { label: 'Cette année', value: formatPrice(stats.year), icon: ArrowTrendingUpIcon, color: 'text-primary', bg: 'bg-primary-soft' },
  ];

  return (
    <div>
      <div >
        <div>
          <h1 >Tableau de bord</h1>
          <p >Aperçu de votre activité</p>
        </div>
      </div>

      {/* Cartes CA */}
      <div >
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} >
              <div >
                <div >
                  <Icon className="h-4 w-4" />
                </div>
                <span >{card.label}</span>
              </div>
              <p >{card.value}</p>
            </div>
          );
        })}
      </div>

      {/* Stats secondaires */}
      <div >
        <div >
          <div >
            <div >
              <ShoppingCartIcon  />
            </div>
            <h2 >Commandes</h2>
          </div>
          <p >{stats.ordersCount}</p>
          <p >Total des commandes reçues</p>
          <Link
            href="/vendeur/commandes"
            
          >
            Voir les commandes <ArrowRightIcon  />
          </Link>
        </div>

        <div >
          <div >
            <div >
              <CubeIcon  />
            </div>
            <h2 >Produits</h2>
          </div>
          <p >{stats.productsCount}</p>
          <p >Produits dans le catalogue</p>
          <Link
            href="/vendeur/produits"
            
          >
            Gérer les produits <ArrowRightIcon  />
          </Link>
        </div>
      </div>

      {/* Top 5 produits */}
      <div >
        <div >
          <h2 >Top 5 des produits les plus vendus</h2>
        </div>
        <div >
          {stats.topProducts.length === 0 ? (
            <div >
              Aucune vente pour le moment.
            </div>
          ) : (
            stats.topProducts.map((product, i) => (
              <div key={i} >
                <div >
                  <span >
                    {i + 1}
                  </span>
                  <span >{product.name}</span>
                </div>
                <div >
                  <span className="text-sm font-semibold text-heading">{product.salesCount} vendus</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
