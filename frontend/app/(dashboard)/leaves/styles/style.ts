import { createStyles } from "antd-style";

export const useStyles = createStyles(({ token, css }) => ({
  page: css`
    min-height: 100vh;
    padding: ${token.paddingLG}px;
    background: ${token.colorBgLayout};
  `,
  header: css`
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: ${token.marginSM}px;
    margin-bottom: ${token.marginLG}px;
  `,
  title: css`
    margin: 0;
    font-size: ${token.fontSizeXL}px;
    font-weight: ${token.fontWeightStrong};
    color: ${token.colorText};
  `,
  subtitle: css`
    margin: ${token.marginXS}px 0 0;
    color: ${token.colorTextSecondary};
  `,
  card: css`
    border-radius: ${token.borderRadiusLG}px;
    box-shadow: ${token.boxShadow};
  `,
  toolbar: css`
    display: flex;
    align-items: center;
    gap: ${token.marginSM}px;
  `,
  formGrid: css`
    display: grid;
    gap: ${token.marginSM}px;
  `,
  dateRange: css`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: ${token.marginSM}px;
  `,
}));
