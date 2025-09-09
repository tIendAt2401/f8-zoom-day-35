import PropTypes from 'prop-types'
import clsx from 'clsx'
import styles from './Button.module.scss'
function Button({
    size = 'medium',
    color,
    loading= false,
    disabled =false,
    rounded =false,
    bordered = false,
    children,
    href,
    className, 
    onClick, 
    ...passProps
}){
    const classNames = clsx(
        styles.btn,
        styles[size],
        styles[color],
        className,
        {
            [styles.rounded]: rounded,
            [styles.loading]: loading,
            [styles.disabled]: disabled,
            [styles.bordered]: bordered,
        }
    );
    const isDisable =loading || disabled;
    let Component = href ? 'a' : 'button';
    const handleClick = (e) => {
        if(isDisable) {
            e.preventDefault();
            return;
        }
        onClick?.();
    }
    return <Component {...passProps} href={href} className={classNames} onClick={handleClick}>
        <span className={styles.spinner}></span>
        <span className={styles.label}>{children}</span>
    </Component>
}
Button.propTypes = {
    children: PropTypes.node.isRequired,
    size: PropTypes.string,
    color: PropTypes.string,
    loading: PropTypes.bool,
    disabled: PropTypes.bool,
    primary: PropTypes.bool,
    rounded: PropTypes.bool,
    bordered: PropTypes.bool,
    href: PropTypes.string,
    className: PropTypes.string,
    onClick: PropTypes.func,
}
export default Button