import { Helmet } from 'react-helmet-async';
import { NewsList } from '../components/NewsList';

export const Home = () => {
    return (
        <>
            <Helmet>
                <title>شركة مياه الشرب والصرف الصحى بأسيوط - المركز الإعلامي</title>
                <meta name="description" content="تابع أحدث الأخبار والفعاليات والإعلانات الخاصة بشركة مياه الشرب والصرف الصحى بأسيوط" />
                <meta property="og:title" content="شركة مياه الشرب والصرف الصحى بأسيوط - المركز الإعلامي" />
                <meta property="og:description" content="تابع أحدث الأخبار والفعاليات والإعلانات الخاصة بالشركة أولاً بأول" />
                <meta property="og:type" content="website" />
            </Helmet>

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
        </>
    );
};
