#  React + Vite - Plantilla Inicial

Este proyecto usa **Vite** junto con **React**, ofreciendo una configuración ligera y rápida con compatibilidad para **HMR (Hot Module Replacement)** y reglas básicas de **ESLint**.

---

##  Plugins disponibles

Actualmente, existen dos plugins oficiales que puedes usar:

- [`@vitejs/plugin-react`](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) → utiliza **Babel** (o **oxc** si se ejecuta con [rolldown-vite](https://vite.dev/guide/rolldown)) para permitir la actualización instantánea de componentes.  
- [`@vitejs/plugin-react-swc`](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) → emplea **SWC**, un compilador muy veloz escrito en Rust, para habilitar el *Fast Refresh*.

---

##  Compilador de React

Por defecto, el **React Compiler** no está activado en esta plantilla, ya que puede afectar el rendimiento durante el desarrollo y la construcción del proyecto.  
Si deseas activarlo, puedes seguir las instrucciones oficiales aquí:  
 [Guía de instalación del compilador de React](https://react.dev/learn/react-compiler/installation)

---

##  Ampliar la configuración de ESLint

Si planeas crear una aplicación lista para producción, se recomienda usar **TypeScript** junto con reglas de linting que comprendan los tipos de datos.  
Puedes revisar la plantilla oficial de React con TypeScript en el siguiente enlace:  
 [Plantilla React + TS de Vite](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts)

Para más detalles sobre cómo integrar TypeScript y `typescript-eslint`, visita:  
 [typescript-eslint.io](https://typescript-eslint.io)

---

 **En resumen:**  
Esta plantilla es una base ideal para comenzar proyectos React con Vite: rápida, moderna y totalmente configurable.

