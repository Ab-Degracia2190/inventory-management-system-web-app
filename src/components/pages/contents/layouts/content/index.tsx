import { Outlet } from 'react-router-dom';

const Content = () => {
  return (
    <main className="flex-1 p-4 md:p-8 bg-white dark:bg-gray-800 h-full md:border-r border-gray-200 dark:border-gray-700">
      <Outlet />
    </main>
  );
};

export default Content;