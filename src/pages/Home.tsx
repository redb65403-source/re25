import React from 'react';
import { NewsList } from '../components/NewsList';

export const Home = () => {
    return (
        <div className="space-y-8">
            <div className="flex flex-col items-center justify-center text-center space-y-4 py-8">
                <h1 className="text-4xl font-bold text-gray-900 bg-clip-text text-transparent bg-gradient-to-r from-primary-700 to-primary-500">
                    المركز الإعلامي
                </h1>
                <p className="text-gray-500 max-w-2xl text-lg">
                    تابع أحدث الأخبار والفعاليات والإعلانات الخاصة بالشركة أولاً بأول
                </p>
            </div>

            <NewsList />
        </div>
    );
};
