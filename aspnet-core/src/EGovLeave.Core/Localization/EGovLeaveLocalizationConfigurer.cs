using Abp.Configuration.Startup;
using Abp.Localization.Dictionaries;
using Abp.Localization.Dictionaries.Xml;
using Abp.Reflection.Extensions;

namespace EGovLeave.Localization;

public static class EGovLeaveLocalizationConfigurer
{
    public static void Configure(ILocalizationConfiguration localizationConfiguration)
    {
        localizationConfiguration.Sources.Add(
            new DictionaryBasedLocalizationSource(EGovLeaveConsts.LocalizationSourceName,
                new XmlEmbeddedFileLocalizationDictionaryProvider(
                    typeof(EGovLeaveLocalizationConfigurer).GetAssembly(),
                    "EGovLeave.Localization.SourceFiles"
                )
            )
        );
    }
}
