import { createStyles } from "antd-style";

export const useStyles = createStyles(({ token, css }) => ({
  loading: css`
    min-height: 100vh;
    display: flex;
    background: ${token.colorBgLayout};
  `,
  spinner: css`
    margin: auto;
  `,
}));
