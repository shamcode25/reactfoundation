import { useState, useEffect } from 'react';
import Head from 'next/head';
import styles from '../styles/Home.module.css';
import TaskManager from '../components/TaskManager';

export default function Home() {
  return (
    <>
      <Head>
        <title>Task Manager - Next.js</title>
        <meta name="description" content="Task Manager built with Next.js" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className={styles.main}>
        <TaskManager />
      </main>
    </>
  );
}

