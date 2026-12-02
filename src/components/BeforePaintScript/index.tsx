import { BEFORE_PAINT_SCRIPT } from './constants';
export const BeforePaintScript = () => {
    return <script dangerouslySetInnerHTML={{ __html: BEFORE_PAINT_SCRIPT }} />;
};
