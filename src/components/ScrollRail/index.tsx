import s from './ScrollRail.module.scss';

export const ScrollRail = () => (
    <div
        className={s.rail}
        aria-hidden="true"
    >
        <span>00</span>
        <span className={s.track}>
            <span className={s.thumb} />
        </span>
        <span>100</span>
    </div>
);
