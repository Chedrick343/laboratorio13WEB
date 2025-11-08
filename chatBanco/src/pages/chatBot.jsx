import React from 'react';
import styles from '../styles/chatbot.module.css';
export default function ChatBot() {
  return (
    <section className={styles.chatbotContainer}>
        <header className={styles.chatbotHeader}>
            <h1 className={styles.chatbotTitulo}>Asistente virtual Banco Damena</h1>  
        </header>
        <section className={styles.chatbotMensajes}>
            
        </section>
        <footer className={styles.chatbotFooter}>
            <input className={styles.campoMensajes} type="text" />
            <button className={styles.botonEnviar}>Enviar</button>
        </footer>
    </section>

  );
}