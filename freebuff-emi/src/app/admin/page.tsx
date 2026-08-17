'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CubeIcon,
  ShoppingCartIcon,
  UsersIcon,
  DocumentTextIcon,
  CircleStackIcon,
  ArrowRightIcon } from '@heroicons/react/24/outline';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    produits: 0,
    commandes: 0,
    utilisateurs: 0,
  });

  useEffect(() => {
    async function load() {
      try {
        const [prodRes, cmdRes] = await Promise.all([
          fetch('/api/produits'),
          fetch('/api/commandes?vendeur=true'),
        ]);
        const prodData = await prodRes.json();
        const cmdData = await cmdRes.json();
        setStats({
          produits: prodData.produits?.length || 0,
          commandes: cmdData.commandes?.length || 0,
          utilisateurs: 3, // Valeur statique pour l'instant
        });
      } catch {}
    }
    load();
  }, []);

  const cards = [
    { label: 'Produits', value: stats.produits, href: '/admin/produits', icon: CubeIcon },
    { label: 'Commandes', value: stats.commandes, href: '/admin/utilisateurs', icon: ShoppingCartIcon },
    { label: 'Utilisateurs', value: stats.utilisateurs, href: '/admin/utilisateurs', icon: UsersIcon },
  ];

  return (
    <div>
      <div >
        <h1 >Administration</h1>
        <p >Gérez votre plateforme Emi Market</p>
      </div>

      <div >
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.href} href={card.href} >
              <div >
                <div ><Icon className="h-4 w-4" /></div>
                <span >{card.label}</span>
              </div>
              <p >{card.value}</p>
            </Link>
          );
        })}
      </div>

      <div >
        <div >
          <div >
            <div ><DocumentTextIcon  /></div>
            <h2 >CMS</h2>
          </div>
          <p >Modifiez les sections du site public (hero, témoignages, footer...).</p>
          <Link href="/admin/cms" >
            Gérer le CMS <ArrowRightIcon  />
          </Link>
        </div>

        <div >
          <div >
            <div ><CircleStackIcon  /></div>
            <h2 >Base de données</h2>
          </div>
          <p >Exportez, restaurez ou purgez les données.</p>
          <Link href="/admin/bdd" >
            Gérer la BDD <ArrowRightIcon  />
          </Link>
        </div>
      </div>
    </div>
  );
}
