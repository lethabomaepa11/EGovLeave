import { createStyles } from "antd-style";

export const useStyles = createStyles(({ token, css }) => ({
  page: css`
    min-height: 100vh;
    display: flex;
    padding: ${token.paddingLG}px;
    background: ${token.colorBgLayout};
  `,
  form: css`
    margin: auto;
    width: 100%;
    max-width: 420px;
    display: flex;
    flex-direction: column;
    gap: ${token.margin}px;
    padding: ${token.paddingLG}px;
    border: 1px solid ${token.colorBorder};
    border-radius: ${token.borderRadiusLG}px;
    background: ${token.colorBgContainer};
    box-shadow: ${token.boxShadowSecondary};
  `,
  heading: css`
    margin: 0 0 ${token.marginSM}px;
    font-size: ${token.fontSizeXL}px;
    font-weight: ${token.fontWeightStrong};
    color: ${token.colorText};
  `,
  subheading: css`
    margin: 0;
    color: ${token.colorTextSecondary};
  `,
  field: css`
    display: flex;
    flex-direction: column;
    gap: ${token.marginSM}px;
    color: ${token.colorText};
  `,
  input: css`
    height: 40px;
    padding: 0 ${token.padding}px;
    border-radius: ${token.borderRadiusLG}px;
    border: 1px solid ${token.colorBorder};
    outline: none;
    background: ${token.colorBgContainer};
    color: ${token.colorText};
  `,
  error: css`
    margin: 0;
    color: ${token.colorError};
  `,
  primaryButton: css`
    height: 44px;
    border-radius: ${token.borderRadiusLG}px;
    border: none;
    background: ${token.colorPrimary};
    color: ${token.colorTextLightSolid};
    font-weight: ${token.fontWeightStrong};
    cursor: pointer;

    &:disabled {
      cursor: not-allowed;
      opacity: 0.7;
    }
  `,
  secondaryButton: css`
    height: 44px;
    border-radius: ${token.borderRadiusLG}px;
    border: 1px solid ${token.colorBorder};
    background: ${token.colorBgContainer};
    color: ${token.colorText};
    font-weight: ${token.fontWeightStrong};
    cursor: pointer;
  `,
}));
