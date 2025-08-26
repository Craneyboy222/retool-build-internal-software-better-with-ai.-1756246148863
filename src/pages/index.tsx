import React from 'react';
import { NextPage } from 'next';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { ProjectList } from '../components/ProjectList';
import { Button } from '../components/ui/Button';

const HomePage: NextPage = () => {
  const projects = useSelector((state: RootState) => state.projects.items);
  const loading = useSelector((state: RootState) => state.projects.loading);
  const error = useSelector((state: RootState) => state.projects.error);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center">Welcome to the Enterprise Application</h1>
      <div className="flex justify-between items-center mt-6">
        <h2 className="text-xl">Your Projects</h2>
        <Link href="/projects/new">
          <Button>Create New Project</Button>
        </Link>
      </div>
      {loading && <p>Loading projects...</p>}
      {error && <p className="text-red-500">Error loading projects: {error}</p>}
      <ProjectList projects={projects} />
    </div>
  );
};

export default HomePage;